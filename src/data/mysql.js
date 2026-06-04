export const mysqlContent = {
    // --- FREE MODULES (1-5) ---
    1: {
        title: "Module 1: Introduction to Relational Databases (RDBMS)",
        description: "The core concepts of data persistence, relational modeling, and how MySQL powers the modern web.",
        sections: [
            { 
                heading: "What is a Database?", 
                text: "A database is an organized, digital collection of structured information. Unlike a spreadsheet, a Relational Database Management System (RDBMS) like MySQL is designed to handle massive datasets, multiple concurrent users, and complex relationships between data points." 
            },
            { 
                heading: "The Relational Model", 
                text: "Invented by E.F. Codd, this model organizes data into tables (relations) consisting of rows (records) and columns (attributes). Tables are linked using unique identifiers called Primary Keys and Foreign Keys, ensuring data consistency across the entire system." 
            },
            {
                heading: "Why MySQL?",
                text: "MySQL is an open-source RDBMS known for its reliability, speed, and ease of use. It is the 'M' in the LAMP stack (Linux, Apache, MySQL, PHP/Python) and is trusted by giants like Facebook, Twitter, and YouTube."
            }
        ],
        code: "-- Create a database with specific character sets for global support\nCREATE DATABASE IF NOT EXISTS edustack_pro\nCHARACTER SET utf8mb4\nCOLLATE utf8mb4_unicode_ci;\n\nUSE edustack_pro;"
    },
    2: {
        title: "Module 2: MySQL Environment Setup & Workbench",
        description: "Configuring your development environment and mastering the GUI and CLI tools.",
        sections: [
            { 
                heading: "Installing MySQL Server", 
                text: "The first step involves installing the MySQL Community Server. During setup, you configure the root password and define whether MySQL should run as a background service on your OS (Windows, macOS, or Linux)." 
            },
            { 
                heading: "MySQL Workbench vs CLI", 
                text: "MySQL Workbench provides a visual 'point-and-click' interface for EER modeling and server administration. However, professional DBAs often prefer the Command Line Interface (CLI) for its speed and scripting capabilities." 
            },
            {
                heading: "Connecting to the Server",
                text: "To connect, you need four pieces of information: the Hostname (usually localhost), the Port (default 3306), the Username, and the Password. Securing this connection is the first step in database security."
            }
        ],
        code: "-- Checking system variables and version via CLI\nSELECT VERSION(), CURRENT_DATE(), USER();\n\n-- Show all active databases on the server\nSHOW DATABASES;"
    },
    3: {
        title: "Module 3: Basic SQL Syntax & DDL Commands",
        description: "Understanding the grammar of SQL and the Data Definition Language used to build schemas.",
        sections: [
            { 
                heading: "SQL Command Categories", 
                text: "SQL is divided into sub-languages: DDL (Data Definition) for structure, DML (Data Manipulation) for content, and DCL (Data Control) for permissions. Understanding these categories is essential for mastering database administration." 
            },
            { 
                heading: "Creating and Modifying Tables", 
                text: "The CREATE TABLE statement defines the structure of your data. You can later use ALTER TABLE to add columns, rename fields, or change data types without deleting your existing data." 
            },
            {
                heading: "Dropping and Truncating",
                text: "DROP deletes the entire table structure and its data, while TRUNCATE empties the table of all records but keeps the structure intact for future use. Use these with extreme caution."
            }
        ],
        code: "CREATE TABLE students (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  first_name VARCHAR(50) NOT NULL,\n  last_name VARCHAR(50) NOT NULL,\n  email VARCHAR(100) UNIQUE,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);"
    },
    4: {
        title: "Module 4: Data Retrieval with the SELECT Statement",
        description: "Mastering the most common SQL command to query and filter information.",
        sections: [
            { 
                heading: "The SELECT Clause", 
                text: "Retrieving data involves selecting specific columns rather than using 'SELECT *'. This reduces network overhead and improves the performance of your applications." 
            },
            { 
                heading: "Filtering with WHERE", 
                text: "The WHERE clause uses operators like =, <>, >, <, and BETWEEN to narrow down results. You can combine multiple conditions using logical operators like AND, OR, and NOT." 
            },
            {
                heading: "Sorting and Limiting",
                text: "Use ORDER BY to sort data (ASC/DESC) and the LIMIT clause to implement pagination in web applications, ensuring you only retrieve the data you need to show on a single page."
            }
        ],
        code: "-- Complex filtering and sorting\nSELECT first_name, last_name, email \nFROM students \nWHERE email LIKE '%@gmail.com' \nORDER BY last_name ASC \nLIMIT 10 OFFSET 0;"
    },
    5: {
        title: "Module 5: Data Types & Schema Optimization",
        description: "Choosing the right storage types to ensure efficiency and data accuracy.",
        sections: [
            { 
                heading: "Numeric and String Types", 
                text: "Choosing between INT, DECIMAL, and FLOAT is critical. For financial data, always use DECIMAL to avoid rounding errors. For text, use VARCHAR for variable lengths or TEXT for large descriptions." 
            },
            { 
                heading: "Temporal and Binary Types", 
                text: "MySQL offers DATE, DATETIME, and TIMESTAMP. Use TIMESTAMP for tracking record creation times as it automatically adjusts for time zones." 
            },
            {
                heading: "ENUM and SET",
                text: "For columns with a fixed set of values (like 'Active', 'Pending', 'Closed'), the ENUM type restricts data entry to only those specific strings, providing built-in validation."
            }
        ],
        code: "ALTER TABLE students \nADD COLUMN gpa DECIMAL(3, 2) AFTER email,\nADD COLUMN status ENUM('active', 'inactive', 'graduated') DEFAULT 'active';\n\nDESCRIBE students;"
    },

    // --- BASIC MODULES (6-10) ---
    6: {
        title: "Module 6: Aggregate Functions & Data Analysis",
        description: "Using SQL for mathematical summaries and statistical calculations.",
        sections: [
            { 
                heading: "The Big Five Functions", 
                text: "COUNT(), SUM(), AVG(), MIN(), and MAX() allow you to perform calculations across thousands of rows instantly. These are the building blocks of business intelligence reporting." 
            },
            { 
                heading: "Counting Distinct Values", 
                text: "By using COUNT(DISTINCT column_name), you can find the number of unique entries in a dataset, such as the number of unique cities your students come from." 
            },
            {
                heading: "Handling NULLs in Aggregates",
                text: "Aggregate functions (except COUNT(*)) generally ignore NULL values. Understanding this behavior is vital for ensuring your averages and sums are mathematically accurate."
            }
        ],
        code: "SELECT \n  COUNT(*) AS total_students, \n  AVG(gpa) AS class_average, \n  MAX(gpa) AS top_performer \nFROM students \nWHERE status = 'active';"
    },
    7: {
        title: "Module 7: Data Grouping & HAVING Clause",
        description: "Organizing result sets into categories and filtering aggregated data.",
        sections: [
            { 
                heading: "The GROUP BY Mechanism", 
                text: "GROUP BY collapses multiple rows into summary rows based on a shared value. For example, grouping students by their 'Major' to see the count per department." 
            },
            { 
                heading: "WHERE vs HAVING", 
                text: "The WHERE clause filters rows *before* they are grouped. The HAVING clause is used to filter groups *after* they are aggregated. This is a common point of confusion for beginners." 
            },
            {
                heading: "Multi-column Grouping",
                text: "You can group by multiple columns (e.g., group by Year AND Major) to create detailed hierarchical reports within a single SQL query."
            }
        ],
        code: "SELECT major, status, COUNT(*) \nFROM students \nGROUP BY major, status \nHAVING COUNT(*) > 5 \nORDER BY major;"
    },
    8: {
        title: "Module 8: INNER JOIN: Combining Related Tables",
        description: "The heart of relational databases: fetching data that lives across multiple tables.",
        sections: [
            { 
                heading: "Understanding Relationships", 
                text: "Data normalization splits information into separate tables to avoid redundancy. Joins are the mechanism used to stitch that information back together during a query." 
            },
            { 
                heading: "The ON Keyword", 
                text: "The ON clause specifies the join condition, typically matching the Primary Key of one table to the Foreign Key of another. Without this, you get a Cartesian Product (every row matched with every row)." 
            },
            {
                heading: "Aliasing Tables",
                text: "When joining multiple tables, using aliases (e.g., 'students AS s') makes your queries more readable and avoids 'Ambiguous Column' errors when two tables have the same column names."
            }
        ],
        code: "SELECT s.first_name, c.course_name, e.enrollment_date \nFROM students s \nINNER JOIN enrollments e ON s.id = e.student_id \nINNER JOIN courses c ON e.course_id = c.id;"
    },
    9: {
        title: "Module 9: Outer Joins (LEFT, RIGHT, FULL)",
        description: "Querying data even when matches don't exist in the related tables.",
        sections: [
            { 
                heading: "The LEFT JOIN Logic", 
                text: "A LEFT JOIN returns all records from the 'left' table and the matched records from the 'right' table. If no match exists, the right side returns NULL. This is perfect for finding 'students who haven't enrolled in any courses'." 
            },
            { 
                heading: "The RIGHT JOIN Use-Case", 
                text: "Functionally the same as a LEFT JOIN but priorities the right-most table. Most developers use LEFT JOIN exclusively for consistency and readability." 
            },
            {
                heading: "Self Joins",
                text: "A table can be joined to itself. This is useful for hierarchical data, such as an employees table where one column lists the ID of that employee's manager (who is also an employee)."
            }
        ],
        code: "-- Finding students without courses\nSELECT s.first_name, s.last_name, e.course_id \nFROM students s \nLEFT JOIN enrollments e ON s.id = e.student_id \nWHERE e.course_id IS NULL;"
    },
    10: {
        title: "Module 10: Subqueries & Nested Logic",
        description: "Boosting query power by placing one SELECT statement inside another.",
        sections: [
            { 
                heading: "Scalar vs Table Subqueries", 
                text: "A scalar subquery returns a single value (like an average) to be used in a comparison. A table subquery returns a set of values, usually used with the IN or EXISTS operators." 
            },
            { 
                heading: "Correlated Subqueries", 
                text: "These are subqueries that reference columns from the outer query. They are evaluated once for each row processed by the outer query, making them powerful but potentially slower." 
            },
            {
                heading: "The EXISTS Operator",
                text: "EXISTS is often more efficient than IN for subqueries. It stops searching as soon as it finds a single match, saving CPU cycles on large datasets."
            }
        ],
        code: "-- Select students whose GPA is higher than the average\nSELECT first_name, gpa \nFROM students \nWHERE gpa > (SELECT AVG(gpa) FROM students);"
    },

    // --- PREMIUM MODULES (11-15) ---
    11: {
        title: "Module 11: Database Constraints & Integrity",
        description: "Enforcing business rules at the database level to prevent data corruption.",
        sections: [
            { 
                heading: "Primary and Foreign Keys", 
                text: "The Primary Key uniquely identifies a row. The Foreign Key creates a link to another table. Together, they enforce 'Referential Integrity,' preventing orphans in your data." 
            },
            { 
                heading: "CHECK and UNIQUE Constraints", 
                text: "UNIQUE ensures no two rows have the same value (like emails). CHECK constraints (supported in MySQL 8.0+) allow you to set rules, like 'age must be greater than 18'." 
            },
            {
                heading: "ON DELETE CASCADE",
                text: "This setting determines what happens when a parent record is deleted. 'CASCADE' automatically deletes child records, while 'SET NULL' or 'RESTRICT' provide alternative safety measures."
            }
        ],
        code: "CREATE TABLE profiles (\n  user_id INT,\n  bio TEXT,\n  FOREIGN KEY (user_id) REFERENCES students(id) \n  ON DELETE CASCADE\n);"
    },
    12: {
        title: "Module 12: Indexing for High Performance",
        description: "Optimizing the speed of SELECT queries using B-Tree and Hash indexes.",
        sections: [
            { 
                heading: "How Indexes Work", 
                text: "Think of an index like the index at the back of a book. Instead of scanning the entire table (Full Table Scan), MySQL looks up the value in a sorted list and jumps directly to the data's location." 
            },
            { 
                heading: "Types of Indexes", 
                text: "MySQL primarily uses B-Tree indexes. You can also create 'Composite Indexes' on multiple columns, which are highly effective for queries that filter by more than one field." 
            },
            {
                heading: "The Cost of Indexing",
                text: "While indexes speed up reads (SELECT), they slow down writes (INSERT, UPDATE, DELETE) because the index must be updated every time the data changes. Indexing should be strategic."
            }
        ],
        code: "-- Improving search performance for emails\nCREATE INDEX idx_email ON students(email);\n\n-- Analyzing query performance\nEXPLAIN SELECT * FROM students WHERE email = 'test@edu.com';"
    },
    13: {
        title: "Module 13: Views, Stored Procedures & Triggers",
        description: "Automating workflows and abstracting complexity within the database.",
        sections: [
            { 
                heading: "Virtual Tables (Views)", 
                text: "A view is a saved query that you can treat like a table. It hides complex joins from the end-user and can be used to restrict access to sensitive columns." 
            },
            { 
                heading: "Stored Procedures", 
                text: "Procedures are groups of SQL statements stored on the server. They accept parameters and can contain logic (IF, WHILE), allowing you to move business logic into the database layer." 
            },
            {
                heading: "Triggers",
                text: "Triggers are blocks of code that execute automatically 'BEFORE' or 'AFTER' an INSERT, UPDATE, or DELETE. They are perfect for auditing changes or auto-calculating fields."
            }
        ],
        code: "DELIMITER //\nCREATE PROCEDURE GetStudentGrades(IN student_id INT)\nBEGIN\n    SELECT * FROM enrollments WHERE id = student_id;\nEND //\nDELIMITER ;"
    },
    14: {
        title: "Module 14: Transactions & ACID Compliance",
        description: "Ensuring database reliability and data safety during complex operations.",
        sections: [
            { 
                heading: "What is a Transaction?", 
                text: "A transaction is a unit of work where multiple SQL statements are treated as one. If any part fails, the entire transaction is rolled back, leaving the database in its original state." 
            },
            { 
                heading: "The ACID Properties", 
                text: "Relational databases must be: Atomicity (All or nothing), Consistency (Valid data), Isolation (Independent), and Durability (Permanent)." 
            },
            {
                heading: "Savepoints and Rollbacks",
                text: "You can use SAVEPOINTS to create 'checkpoints' within a long transaction, allowing you to roll back to a specific spot without canceling the entire operation."
            }
        ],
        code: "START TRANSACTION;\nUPDATE students SET gpa = 4.0 WHERE id = 1;\n-- If something goes wrong:\n-- ROLLBACK;\n-- If everything is correct:\nCOMMIT;"
    },
    15: {
        title: "Module 15: Security, User Roles & Backup",
        description: "Protecting your data from unauthorized access and catastrophic loss.",
        sections: [
            { 
                heading: "The Principle of Least Privilege", 
                text: "Users should only have the minimum permissions they need to do their job. Never use the 'root' user for your web applications; create a dedicated user instead." 
            },
            { 
                heading: "Granting and Revoking", 
                text: "MySQL uses the GRANT statement to assign permissions (SELECT, INSERT, etc.) and REVOKE to take them away. Permissions can be applied at the global, database, or even table level." 
            },
            {
                heading: "Backup Strategies (mysqldump)",
                text: "Regular backups are mandatory. The 'mysqldump' utility creates a logical backup of your database by generating a file filled with the SQL commands needed to recreate your data."
            }
        ],
        code: "-- Creating a restricted user\nCREATE USER 'app_user'@'localhost' IDENTIFIED BY 'secure_password';\nGRANT SELECT, INSERT, UPDATE ON edustack_pro.* TO 'app_user'@'localhost';\nFLUSH PRIVILEGES;"
    }
};