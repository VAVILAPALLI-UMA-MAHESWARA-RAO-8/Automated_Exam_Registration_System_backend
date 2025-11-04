# Automated-Exam-Registration
Develop a web platform that allows users to fill application forms once and autofill the same information in another module by logging in, reducing repetitive form submissions.


//Automated student exam registrations


//for nodejs

* node -v (check version)
* if not installed install through chrome 
* node -v (check version)
* Initialize a Node.js project: (npm init -y)
* Step 3: Install Packages for Your Project // If you need specific packages (like Express for backend or React for frontend): (npm install express)
* to run server(node app.js)
* to stop server(ctrl+c)




Project: Automated Exam Registration System (Autofill)

Objective:
Develop a web platform that allows users to fill application forms once and autofill the same information in another module by logging in, reducing repetitive form submissions.

1. Project Structure

input-application folder

Collects user data (Name, Surname, Email, Phone, Address) via a form.

Stores data in MySQL database.

Includes server.js to handle form submission and database connection.

autofill-testing folder

Handles login with the email used in input-application.

Fetches user data from the same database.

Autofills application form in the public folder.

public folder

Contains login.html and application.html (autofill form).

2. Technologies Used

Node.js with Express for server-side logic.

MySQL for database storage.

Body-parser for handling JSON form submissions.

LocalStorage for storing logged-in user info temporarily.

HTML/CSS/JS for frontend forms and autofill functionality.

3. Steps Taken

Setup input-application

Initialized Node.js project with npm init -y.

Installed packages: express, body-parser, mysql2.

Created a MySQL table applicants with columns:

id, firstName, surname, email, phone, address


Built form to collect user info and save to database.

Setup autofill-testing

Initialized separate Node.js project.

Connected to the same database as input-application.

Created login page (login.html) and application form (application.html).

Used fetch() in JS to submit login and retrieve only that user’s data.

Autofilled form fields with data stored in localStorage.

Autofill logic

On login, query database with WHERE email = ? to fetch only the logged-in user.

Save returned user object in localStorage.

On page load of application form, read localStorage and fill fields automatically.

Form submission

Added submit button in autofill form.

Clicking submit:

Optionally clears localStorage.

Redirects user back to login page.

4. Problems Faced & Solutions
Problem	Cause	Solution
Cannot GET / on server	No route defined for /	Added app.get("/", ...) to serve login.html
Login returning all users	SQL query missing WHERE email = ?	Updated query to fetch only the logged-in user
Invalid credentials	Input-application DB had no password column	Modified login to check only email
Submit button didn’t redirect	JS was missing preventDefault and redirect logic	Added event listener to handle form submission and redirect
Autofill fields not populating	JS IDs didn’t match DB column names	Updated JS to match database column names exactly
Database connection errors	Incorrect password, missing database	Verified DB credentials and ensured table exists
touch command not working on Windows	Windows does not support Unix touch	Created files manually via File Explorer

5. Key Learnings

How to connect two Node.js projects to the same database.

Importance of matching column names between DB and frontend JS.

How to use localStorage for session-less temporary data storage.

Handling frontend form submission and redirection via JS.

Debugging server responses and SQL queries for correct filtering.

