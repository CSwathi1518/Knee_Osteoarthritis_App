<?php

// Database connection parameters
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "sample";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get the POST data from the request
$joint_space_width = $_POST['joint_space_width'];
$grade = $_POST['grade'];
$stage = $_POST['stage'];

// Validate form inputs
if (empty($joint_space_width) || empty($grade) || empty($stage)) {
    die(json_encode(["success" => false, "message" => "Please fill in all required fields."]));
}

// Upload image
$imageDir = "uploads/";
$imagePath = $imageDir . basename($_FILES["image"]["name"]);

if (move_uploaded_file($_FILES["image"]["tmp_name"], $imagePath)) {
    // Image uploaded successfully, proceed with database insertion

    // Prepare SQL statement
    $sql = "INSERT INTO JointSpace (image, joint_space_width, grade, stage) VALUES (?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);

    // Bind parameters
    $stmt->bind_param("ssss", $imagePath, $joint_space_width, $grade, $stage);

    // Execute statement
    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Form submitted successfully."]);
    } else {
        echo json_encode(["success" => false, "message" => "Error inserting data into database: " . $stmt->error]);
    }

    // Close statement
    $stmt->close();
} else {
    // Image upload failed
    die(json_encode(["success" => false, "message" => "Error uploading image."]));
}

// Close connection
$conn->close();

?>
