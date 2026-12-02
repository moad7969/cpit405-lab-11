<?php
// CPIT-405 Lab 11 — Ajax (JSON + PHP)
// Student: Mohammed Abdullah Alharbi — ID: 2337452

// Task 1: store the table as an array with keys (associative arrays)
$students = [
    ['name' => 'Mohammad', 'total' => 4],
    ['name' => 'Fahad', 'total' => 3.5],
];

// Task 2: translate the array into JSON with json_encode
header('Content-Type: application/json; charset=utf-8');
echo json_encode($students);
