# Database Management System

Database Fundamentals and DBMS
At its heart, a computer system manages vast amounts of information. To do this efficiently, we use databases.

Data: Raw facts and figures, such as a student's name, roll number, or marks.
Information: Processed data that is meaningful and useful. For example, a student's marks combined with their name and subject give us information about their performance.
Database: An organised collection of related data, stored and accessed electronically. Think of it as a structured container for information, designed for efficient storage and retrieval. For instance, a school database would store information about students, teachers, courses, and exam results.
A Database Management System (DBMS) is software used to store, manage, and retrieve data efficiently. It acts as an interface between the users/applications and the database, allowing users to define, create, query, update, and administer a database. Popular examples include MySQL, Oracle, and Microsoft SQL Server.

Importance and Applications of DBMS:

Data Redundancy Reduction: DBMS helps eliminate duplicate data, saving storage space and ensuring consistency.
Data Security: It provides mechanisms to protect data from unauthorised access and ensures data integrity.
Data Sharing: Multiple users and applications can access the same data concurrently.
Data Backup and Recovery: DBMS provides tools to back up data and restore it in case of system failures.
Improved Data Access: Users can quickly retrieve specific information using queries.
Applications: DBMS is used extensively in various fields like banking, e-commerce, education, healthcare, and inventory management.
Data Types, Tables, Rows, Columns, and Keys
To effectively store and manage data, a database needs a structured approach. This involves understanding data types, how data is organised into tables, and the role of keys.

Data Types:

Data types define the kind of data that can be stored in a column, ensuring data integrity and efficient storage. Common data types include:

`INT` (Integer): For whole numbers (e.g., student roll number, age).
`VARCHAR`(size) (Variable Character): For strings of characters of varying length, up to a specified maximum (e.g., student name, address).
`DATETIME`: For storing date and time values (e.g., date of birth, admission date).
`CURRENCY` (or similar, like `DECIMAL` or `FLOAT` for monetary values): For storing financial amounts.
Tables, Rows, and Columns:

Data in a relational database is organised into tables, which are similar to spreadsheets.

Table: A collection of related data organised in rows and columns. Each table represents a specific entity (e.g., Students, Courses).
Column (Field/Attribute): A vertical entity in a table that contains a specific type of data for all records (e.g., 'Student_Name', 'Age').
Row (Record/Tuple): A horizontal entity in a table that represents a single, complete set of related data for an entity (e.g., all information about one specific student).
Example Table: `Students`

|-----------------|-----------------------|--------------|----------------|
|Roll_No (Column) | Student_Name (Column) | Age (Column) | Grade (Column) |
|-----------------|-----------------------|--------------|----------------|
|101	          |Ramesh Sharma	      |15	         |10              |
|-----------------|-----------------------|--------------|----------------|
|102	          |Sita Rai	              |16	         |10              |
|-----------------|-----------------------|--------------|----------------|
|103	          |Hari Bahadur	          |15	         |10              |
|-----------------|-----------------------|--------------|----------------|
|Each row above is a 'Record'                                             |
|-----------------|-----------------------|--------------|----------------|

Keys:

Keys are special columns or a set of columns that establish relationships between tables and uniquely identify rows within a table.

Primary Key: A column or a set of columns that uniquely identifies each record in a table. It cannot contain NULL values and must be unique for each record. In the `Students` table above, `Roll_No` would be an ideal primary key.
Foreign Key: A column or a set of columns in one table that refers to the primary key in another table. It establishes a link between two tables, enforcing referential integrity. For example, if we had a `Courses` table with a `Course_ID` primary key, a `Student_Courses` table might have `Roll_No` (foreign key referencing `Students`) and `Course_ID` (foreign key referencing `Courses`).
Introduction to MySQL and SQL Commands (DDL, DML)
MySQL is a popular open-source relational database management system (RDBMS). To interact with MySQL and other relational databases, we use SQL (Structured Query Language).

SQL commands are broadly categorised into two main types:

1. Data Definition Language (DDL):

DDL commands are used to define, modify, and drop database objects like tables, databases, and views. They deal with the structure of the database.

`CREATE`: Used to create new database objects.
> CREATE DATABASE school_db;
> CREATE TABLE Students (
>     Roll_No INT PRIMARY KEY,
>     Student_Name VARCHAR(100),
>     Age INT,
>     Grade INT
> );
Explanation: The first command creates a new database named `school_db`. The second command creates a table named `Students` with four columns: `Roll_No` (integer, primary key), `Student_Name` (variable character string up to 100 characters), `Age` (integer), and `Grade` (integer).

`ALTER`: Used to modify the structure of an existing database object.
> ALTER TABLE Students
> ADD COLUMN Email VARCHAR(100);
Explanation: This command adds a new column named `Email` with a `VARCHAR(100)` data type to the `Students` table.

`DROP`: Used to delete existing database objects.
> DROP TABLE Students;
> DROP DATABASE school_db;
Explanation: The first command deletes the `Students` table. The second command deletes the entire `school_db` database.

2. Data Manipulation Language (DML):

DML commands are used to manage data within database objects. They deal with the data itself, not the structure.

`INSERT`: Used to add new rows (records) of data into a table.
> INSERT INTO Students (Roll_No, Student_Name, Age, Grade)
> VALUES (101, 'Ramesh Sharma', 15, 10);
Explanation: This command inserts a new record into the `Students` table with the specified values for each column.

`SELECT`: Used to retrieve data from one or more tables. This is the most frequently used SQL command.
> SELECT * FROM Students;
> SELECT Student_Name, Grade FROM Students WHERE Age > 15;
Explanation: The first command retrieves all columns (`*`) and all rows from the `Students` table. The second command retrieves only the `Student_Name` and `Grade` columns for students whose `Age` is greater than 15.

`UPDATE`: Used to modify existing data in a table.
> UPDATE Students
> SET Grade = 11
> WHERE Roll_No = 101;
Explanation: This command updates the `Grade` to 11 for the student with `Roll_No` 101.

`DELETE`: Used to remove existing rows (records) from a table.
> DELETE FROM Students
> WHERE Roll_No = 103;
Explanation: This command deletes the record of the student with `Roll_No` 103 from the `Students` table.

Practical: MySQL Installation, Database/Table Creation, Key Implementation, Data Manipulation
The practical tasks in Database Management System involve hands-on experience with an open-source database application like MySQL. While we can't perform the actual installation and interaction here, understanding the steps is crucial.

1. Download and Install Open Source Database Application:

You would typically download MySQL Community Server and MySQL Workbench (a graphical tool for database management) from the official MySQL website. The installation process involves following on-screen instructions, setting a root password, and configuring basic server settings.

2. Create a Database:

After installation, you can use SQL commands within MySQL Workbench or a command-line interface to create a new database.

> CREATE DATABASE my_school;
This command creates a new database named my_school.

3. Create Tables with Various Attributes and Appropriate Data Types:

Once the database is created, you select it and then define tables to store your data.

> USE my_school;
> CREATE TABLE Students (
>     StudentID INT PRIMARY KEY AUTO_INCREMENT,
>     FirstName VARCHAR(50) NOT NULL,
>     LastName VARCHAR(50) NOT NULL,
> DateOfBirth DATE,
>     GradeLevel INT
> );
> CREATE TABLE Courses (
>     CourseID INT PRIMARY KEY AUTO_INCREMENT,
>     CourseName VARCHAR(100) NOT NULL,
>     Credits INT
> );
Here, two tables, `Students` and `Courses`, are created with specific columns and data types. `PRIMARY KEY AUTO_INCREMENT` automatically assigns unique IDs, and `NOT NULL` ensures that a column cannot be left empty.

4. Implement Primary Key in Tables:

As seen in the `CREATE TABLE` statements above, the `PRIMARY KEY` constraint is applied to `StudentID` and `CourseID` to ensure unique identification for each record in their respective tables.

5. Define Relationships Between Tables Using Foreign Keys:

To link students to courses, you might create an enrolment table.

> CREATE TABLE Enrollments (
>     EnrollmentID INT PRIMARY KEY AUTO_INCREMENT,
>     StudentID INT,
>     CourseID INT,
>     EnrollmentDate DATE,
>     FOREIGN KEY (StudentID) REFERENCES Students(StudentID),
>     FOREIGN KEY (CourseID) REFERENCES Courses(CourseID)
> );
This creates an `Enrollments` table where `StudentID` and `CourseID` are foreign keys, linking to the `Students` and `Courses` tables respectively.

6. Modify Table Using `ALTER` Command:

You can add, drop, or modify columns in an existing table.

> ALTER TABLE Students
> ADD COLUMN Email VARCHAR(100) UNIQUE;
This adds an `Email` column to the `Students` table, ensuring each email is unique.

7. Insert Appropriate Data in Tables:

Populate your tables with data using the INSERT command.

> INSERT INTO Students (FirstName, LastName, DateOfBirth, GradeLevel)
> VALUES ('Aisha', 'Thapa', '2008-05-10', 10);
> INSERT INTO Courses (CourseName, Credits)
> VALUES ('Computer Science', 4);
These commands add records to the `Students` and `Courses` tables.

8. Display All the Data Using the `SELECT` Statement:

To view the data you've entered:

> SELECT * FROM Students;
This displays all columns and rows from the Students table.

9. Display Specified Record Using WHERE Clause and LIKE (%, _):

To retrieve specific data:

> SELECT * FROM Students
> WHERE GradeLevel = 10 AND LastName LIKE 'T%';
> SELECT FirstName, LastName FROM Students
> WHERE FirstName LIKE '_aisha';
The first query retrieves all students in Grade 10 whose last name starts with 'T'. The second retrieves students whose first name has 'aisha' as the second to sixth characters (using underscore for single character wildcard).

10. Update and Delete the Records From the Existing Tables:

To change or remove data:

> UPDATE Students
> SET GradeLevel = 11
> WHERE FirstName = 'Aisha';
> DELETE FROM Students
> WHERE StudentID = 1;
The first command updates Aisha's grade level. The second deletes the student with `StudentID` 1.

Activities & Practice
Question: What is the primary difference between 'data' and 'information' in the context of a database?

Answer: Data refers to raw, unprocessed facts and figures, while information is processed, organised, and meaningful data.

Question: Name two DDL commands and two DML commands, and briefly explain their purpose.

Answer:

DDL: CREATE (to make new database objects like tables), DROP (to delete database objects).
DML: INSERT (to add new records into a table), SELECT (to retrieve data from a table).
Question: In a table named Products with columns ProductID, ProductName, and Price, which column would be most suitable as a Primary Key and why?

Answer: ProductID would be most suitable as a Primary Key because it is likely to contain unique values for each product, ensuring that every record can be distinctly identified.

Question: Write an SQL command to retrieve the ProductName and Price of all products from the Products table where the Price is greater than 500.

Answer:

SELECT ProductName, Price FROM Products WHERE Price > 500;
Sample Exam Questions
These questions are representative of what you might encounter in your SEE Class 10 Computer Science examination, based on the curriculum and model question patterns.

Which key uniquely identifies each record in a database table?

a. Composite key

b. Primary key

c. Candidate key

d. Unique key

Solution: b. Primary key

Which SQL command is used to retrieve student information from a database table?

a. INSERT

b. UPDATE

c. SELECT

d. ALTER

Solution: c. SELECT

Define a Database Management System (DBMS) and mention one advantage of using it.

Solution:

A Database Management System (DBMS) is software used to store, manage, and retrieve data efficiently. It acts as an interface between users/applications and the database, allowing for organised data handling.

One advantage of using a DBMS is that it reduces data redundancy, meaning it helps to avoid storing duplicate information, which saves storage space and ensures data consistency.

Define database and DBMS. Also, explain fields and records with suitable examples.

Solution:

A database is an organised collection of related data, stored and accessed electronically. For example, a library database stores information about books, members, and borrowings.

A Database Management System (DBMS) is software used to store, manage, and manipulate databases. Examples include MySQL and Oracle.

Explanation of Fields and Records:

A field (also known as a column or attribute) is a single piece of information within a record. For example, in a 'Students' table, 'Name', 'Age', and 'Marks' would be fields.
A record (also known as a row or tuple) is a collection of related fields that represents a single, complete entry in a table. For example, in a 'Students' table, one row containing 'Ram', '16', '85' would represent one student's details.
Example: Student Table

|-------------|-------------|---------------|
|Name (Field) |	Age (Field)	| Marks (Field) |
|-------------|-------------|---------------|
|Ram	      |16	        | 85            |
|-------------|-------------|---------------|
|Sita	      |15	        | 92            |
|-------------|-------------|---------------|
|Each row above is a 'Record'               |
|-------------|-------------|---------------|