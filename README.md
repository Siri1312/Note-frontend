Notes App – Frontend (HTML, CSS, JavaScript)

This is a frontend interface built using HTML, CSS, and JavaScript to interact with a Spring Boot Notes backend.
The frontend allows users to create, view, update, and delete notes using REST API calls.

---

Features

Add new notes

View all notes

View note details in a display container

Inline edit notes

Delete notes

Automatic refresh of notes list

Pure HTML, CSS, JavaScript (no frameworks)

Connects directly to Spring Boot backend using Fetch API

---

Project Structure

frontend/
│
├── index.html
├── styles.css
└── app.js


---

Backend API Requirement

This frontend connects to a Spring Boot backend running on:

http://localhost:8080

Your app.js uses:

const API = "http://localhost:8080/api/notes";

Make sure your backend has:

@CrossOrigin(origins = "*") in the controller.


---

How to Run the Frontend

You have two simple options:

---

Using VS Code Live Server 

1. Open folder in VS Code


2. Install Live Server extension


3. Right-click index.html → Open With Live Server


4. Frontend runs at:

http://127.0.0.1:5500

Works perfectly with backend running at port 8080.

---

How It Works

1️.Load Notes

loadNotes() fetches all notes and displays them in a list.

2️.Add Note

Input title + content → click Add
Sends POST request to backend.

3️.View Note

Click View
Shows note details inside a container (viewBox) below the list.

4️.Edit Note

Inline editing → updates backend using PUT.

5️.Delete Note

Click Delete → removes note using DELETE API.

---

Files Overview

=> index.html

Main structure of the UI containing:

Add note form

List of notes

View container


=> styles.css

Contains all styling including:

Buttons

Note list

View box

Responsive layout


=> app.js

Handles:

Fetch API calls

CRUD operations

DOM updates

Inline editing

Showing view box
