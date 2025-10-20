<?php
header('Content-Type: application/json');

if (in_array($_SERVER['REQUEST_METHOD'], ['POST', 'PUT'])) {
  if (
    !isset($_SERVER['CONTENT_TYPE']) ||
    stripos($_SERVER['CONTENT_TYPE'], 'application/json') === false
  ) {
    http_response_code(400);
    echo json_encode(["error" => "Content-Type must be application/json"]);
    exit;
  }
}

$input = null;
if (in_array($_SERVER['REQUEST_METHOD'], ['POST', 'PUT'])) {
  $raw = file_get_contents("php://input");
  $input = json_decode($raw, true);
  if (!is_array($input)) {
    echo json_encode(["error" => "Invalid JSON payload"]);
    exit;
  }
}

$conn = new mysqli("mysql", "root", "rootpass", "booksdb");
if ($conn->connect_error) {
  http_response_code(500);
  echo json_encode(["error" => "Database connection failed"]);
  exit;
}

switch ($_SERVER['REQUEST_METHOD']) {
  case 'POST':
    if (empty($input['title']) || empty($input['author'])) {
      echo json_encode(["error" => "Title and Author are required"]);
      exit;
    }
    $stmt = $conn->prepare(
      "INSERT INTO library (title, author, description, year) VALUES (?, ?, ?, ?)"
    );
    $stmt->bind_param(
      "sssi",
      $input['title'],
      $input['author'],
      $input['description'],
      $input['year']
    );
    $stmt->execute();
    echo json_encode([
      "success" => true,
      "book" => [
        "id" => $stmt->insert_id,
        "title" => $input['title'],
        "author" => $input['author'],
        "description" => $input['description'],
        "year" => $input['year']
      ]
    ]);
    break;

  case 'PUT':
    if (empty($input['id'])) {
      echo json_encode(["error" => "ID is required for update"]);
      exit;
    }
    $stmt = $conn->prepare(
      "UPDATE library SET title=?, author=?, description=?, year=? WHERE id=?"
    );
    $stmt->bind_param(
      "sssii",
      $input['title'],
      $input['author'],
      $input['description'],
      $input['year'],
      $input['id']
    );
    $stmt->execute();
    echo json_encode(["success" => true]);
    break;

  case 'DELETE':
    if (empty($_GET['id'])) {
      echo json_encode(["error" => "ID is required"]);
      exit;
    }
    $stmt = $conn->prepare("DELETE FROM library WHERE id=?");
    $stmt->bind_param("i", $_GET['id']);
    $stmt->execute();
    echo json_encode(["success" => true]);
    break;

  case 'GET':
    $res = $conn->query("SELECT * FROM library ORDER BY id DESC");
    $books = $res->fetch_all(MYSQLI_ASSOC);
    echo json_encode(["success" => true, "data" => $books]);
    break;

  default:
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
}

$conn->close();
