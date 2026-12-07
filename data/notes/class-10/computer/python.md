# Programming in Python

Python Basics and User-Defined Functions
Python is known for its clear syntax and readability, making it an excellent language for beginners. Before diving into advanced topics, it's good to revise basic concepts like variables, data types (integers, floats, strings, booleans), operators, and control flow statements (if-else, for loops, while loops).

User-defined functions are blocks of organized, reusable code that perform a single, related action. They help break down large programs into smaller, manageable, and modular chunks, improving code readability and efficiency.

Key concepts related to functions include:

Defining a function: Functions are defined using the def keyword, followed by the function name and parentheses ().
Parameters: These are variables listed inside the parentheses in the function definition. They act as placeholders for the values the function expects to receive.
Arguments: These are the actual values passed to the function when it is called.
Scope: This refers to the region where a variable is accessible. Variables defined inside a function have local scope, meaning they are only accessible within that function. Variables defined outside any function have global scope.
Return Type: A function can send back a value to the caller using the return statement. If no return statement is used, the function implicitly returns None.
Let's look at an example of a user-defined function:

> def greet(name):
>     """This function greets the person passed in as a parameter."""
>     message = "Hello, " + name + "!"
>     return message
> 
> # Calling the function with an argument
> user_name = "Alice"
> greeting_message = greet(user_name)
> print(greeting_message)
> 
> # Another example: a function to add two numbers
> def add_numbers(num1, num2):
>     sum_result = num1 + num2
>     return sum_result
> 
> result = add_numbers(10, 5)
> print("The sum is:", result)
Output for the above code:

Hello, Alice! The sum is: 15

Python Libraries and Packages
Python's strength lies in its vast collection of libraries and packages, which are pre-written modules of code that provide specific functionalities. This allows programmers to reuse code and avoid writing everything from scratch.

Library/Package: A collection of modules (Python files) that contain functions, classes, and variables for specific tasks.
Importing Libraries: You use the import keyword to bring a library's functionalities into your program.
Some popular libraries include:

Math: Part of Python's standard library, it provides mathematical functions like sqrt() (square root), ceil() (ceiling), floor() (floor), pi (value of pi), etc.
Random: Also part of the standard library, used for generating random numbers. Functions include randint() (random integer), random() (random float), choice() (random element from a sequence).
Pandas: A powerful external library for data manipulation and analysis, especially with tabular data (like spreadsheets or database tables). It introduces data structures like DataFrames.
Turtle: A built-in graphics library that allows you to create drawings using a "turtle" cursor that moves on a screen. It's excellent for learning basic programming concepts visually.
Matplotlib: An external library for creating static, interactive, and animated visualizations in Python. It's widely used for plotting data.
Example of using the math and random libraries:

> import math
> import random
> 
> # Using math library
> radius = 7
> area = math.pi * (radius ** 2)
> print(f"The area of a circle with radius {radius} is: {area:.2f}")
> 
> # Using random library
> random_number = random.randint(1, 100) # Generates a random integer between 1 and 100 (inclusive)
> print("A random number between 1 and 100:", random_number)
> 
> my_list = ["apple", "banana", "cherry"]
> random_choice = random.choice(my_list)
> print("Randomly chosen fruit:", random_choice)
Output for the above code (random number will vary):

The area of a circle with radius 7 is: 153.94 A random number between 1 and 100: 42 Randomly chosen fruit: banana

Graphics using Turtle
The Turtle module provides a simple way to draw shapes and patterns. Imagine a virtual turtle on a canvas; you give it commands to move, turn, change color, and draw.

Key Turtle functions:

turtle.Screen(): Sets up the drawing window.
turtle.Turtle(): Creates a new turtle object.
forward(distance): Moves the turtle forward by the specified distance.
backward(distance): Moves the turtle backward.
left(angle): Turns the turtle left by the specified angle (in degrees).
right(angle): Turns the turtle right.
penup(): Lifts the pen, so the turtle moves without drawing.
pendown(): Puts the pen down, so the turtle draws when it moves.
color(color_name): Sets the pen color.
fillcolor(color_name): Sets the fill color for shapes.
begin_fill(): Starts filling a shape.
end_fill(): Stops filling and completes the shape.
shape(shape_name): Changes the turtle's shape (e.g., "turtle", "arrow", "circle").
Example: Drawing a square with Turtle graphics:

> import turtle
> 
> # Set up the screen
> screen = turtle.Screen()
> screen.setup(width=600, height=400)
> screen.bgcolor("lightblue")
> 
> # Create a turtle object
> pen = turtle.Turtle()
> pen.shape("turtle")
> pen.color("green")
> pen.pensize(3)
> 
> # Draw a square
> for _ in range(4):
>     pen.forward(100)
>     pen.right(90)
> 
> # Keep the window open until closed manually
> turtle.done()
This code will open a new window and draw a green square using a turtle-shaped cursor.

Error Handling (try-except)
When you write programs, errors (also called exceptions) can occur. These errors can crash your program if not handled properly. Python's try-except block allows you to gracefully handle these errors.

The code that might cause an error is placed inside the try block.
If an error occurs in the try block, Python jumps to the except block.
The except block specifies what to do when a particular type of error occurs.
A common error is ValueError, which occurs when a function receives an argument of the correct type but an inappropriate value (e.g., trying to convert a non-numeric string to an integer).

Example of `try-except` for `ValueError`:

> try:
>     num_str = input("Enter an integer: ")
>     num = int(num_str)
>     print("You entered:", num)
> except ValueError:
>     print("Invalid input! Please enter a whole number.")
> except Exception as e: # Generic exception handler for any other errors
>     print(f"An unexpected error occurred: {e}")
If the user enters "hello", the output will be "Invalid input! Please enter a whole number." If a valid integer like "10" is entered, the output will be "You entered: 10".

File Handling with Pandas (Read/Write CSV)
Working with files is essential for storing and retrieving data. CSV (Comma Separated Values) files are a common format for tabular data. While Python has built-in functions for file handling, the Pandas library makes reading and writing CSV files much easier and more efficient, especially for large datasets.

Concept of File Handling:

Opening a file: Before you can read from or write to a file, you need to open it.
Modes of File Handling:
'r' (read): Opens a file for reading. (Default mode)
'w' (write): Opens a file for writing. Creates a new file if it doesn't exist, or truncates (empties) the file if it does.
'a' (append): Opens a file for appending. Creates a new file if it doesn't exist, or adds new content to the end of an existing file.
Closing a file: It's good practice to close a file after you're done with it to free up system resources.
Using Pandas for CSV files:

pd.read_csv('filename.csv'): Reads data from a CSV file into a Pandas DataFrame.
dataframe.to_csv('filename.csv', index=False): Writes a Pandas DataFrame to a CSV file. index=False prevents Pandas from writing the DataFrame index as a column in the CSV.
Example: Reading and writing a CSV file using Pandas:

> import pandas as pd
> 
> # 1. Create a sample DataFrame
> data = {
>     'Name': ['Ram', 'Sita', 'Gopal'],
>     'Age':,
>     'City': ['Kathmandu', 'Pokhara', 'Lalitpur']
> }
> df = pd.DataFrame(data)
> 
> # 2. Write the DataFrame to a CSV file
> output_filename = 'students.csv'
> df.to_csv(output_filename, index=False)
> print(f"Data written to {output_filename} successfully.")
> 
> # 3. Read data from the CSV file
> read_df = pd.read_csv(output_filename)
> print("\nData read from CSV:")
> print(read_df)
Output for the above code:

Data written to students.csv successfully. Data read from CSV:    Name  Age       City 0    Ram   25  Kathmandu 1   Sita   30    Pokhara 2  Gopal   22   Lalitpur

This will also create a file named `students.csv` in the same directory as your Python script.

Data Visualization (Matplotlib, Plotly, GGPlot)
Data visualization is the graphical representation of information and data. It helps in understanding trends, patterns, and outliers in data. Matplotlib is a widely used library for creating various types of plots.

Common types of plots for data visualization include:

Line Chart: Used to display trends over time or ordered categories.
Bar Graph: Used for comparing discrete categories.
Pie Plot (Pie Chart): Used to show proportions of a whole.
Example: Creating a bar graph using Matplotlib:

> import matplotlib.pyplot as plt
> import pandas as pd
> 
> # Sample data
> categories = ['A', 'B', 'C', 'D']
> values =
> 
> # Create a bar chart
> plt.figure(figsize=(8, 6)) # Optional: set figure size
> plt.bar(categories, values, color='skyblue')
> plt.xlabel('Categories')
> plt.ylabel('Values')
> plt.title('Sample Bar Chart')
> plt.grid(axis='y', linestyle='--') # Add a grid for better readability
> plt.show()
> 
> # Example using Pandas and Matplotlib for a line chart
> data = {'Month': ['Jan', 'Feb', 'Mar', 'Apr'],
>         'Sales':}
> sales_df = pd.DataFrame(data)
> 
> plt.figure(figsize=(7, 5))
> plt.plot(sales_df['Month'], sales_df['Sales'], marker='o', linestyle='-', color='red')
> plt.xlabel('Month')
> plt.ylabel('Sales')
> plt.title('Monthly Sales Trend')
> plt.grid(True)
> plt.show()
This code will generate two separate plot windows: one showing a bar chart and another showing a line chart of monthly sales.

Project Work: Python Project Development and Reporting
The best way to solidify your Python programming skills is by working on projects. For your project work, you are encouraged to:

Develop a simple project: Use the concepts learned, including libraries (like Pandas, Turtle, Matplotlib), user-defined functions, and data visualization tools. Examples could be a simple calculator, a data analysis script, a basic game using Turtle, or a program that visualizes some data.
Prepare a simple report: Document the process you followed during development. This report should outline your project idea, the tools and libraries used, the challenges faced, and the solutions implemented.
Activities & Practice
1. **User-Defined Function:** Write a Python function called calculate_area_rectangle(length, width) that takes the length and width of a rectangle as arguments and returns its area. Then, call this function with sample values and print the result.

**Answer:**

> def calculate_area_rectangle(length, width):
>     return length * width
> 
> area = calculate_area_rectangle(5, 8)
> print("Area of rectangle:", area)
2. **Turtle Graphics:** Write Python code using the Turtle module to draw a simple triangle. Set the pen color to blue and fill the triangle with yellow.

**Answer:**

> import turtle
> 
> pen = turtle.Turtle()
> pen.color("blue")
> pen.fillcolor("yellow")
> pen.begin_fill()
> 
> for _ in range(3):
>     pen.forward(100)
>     pen.left(120)
> 
> pen.end_fill()
> turtle.done()
3. **Error Handling:** Modify the following code to handle a ZeroDivisionError if the user tries to divide by zero:

> num1 = float(input("Enter numerator: "))
> num2 = float(input("Enter denominator: "))
> result = num1 / num2
> print("Result:", result)
**Answer:**

> try:
>     num1 = float(input("Enter numerator: "))
>     num2 = float(input("Enter denominator: "))
>     result = num1 / num2
>     print("Result:", result)
> except ZeroDivisionError:
>     print("Error: Cannot divide by zero!")
> except ValueError:
>     print("Error: Invalid input. Please enter numbers.")
Sample Exam Questions
Here are some sample questions based on the "Programming in Python" unit, reflecting the types of questions you might encounter in your SEE Computer Science exam.

1. Which keyword is used to define a function in Python?

a. def

b. fun

c. define

d. function

**Solution:** a. def

2. A student has written the following Python code to check whether a number is even or odd:

> num = int(input("Enter a number: "))
> if num % 2 == 0:
>     print("Even")
> else:
>     print("Odd")
However, the program shows an error when the user enters a decimal value like 4.5. What is the best modification to make the program more robust?

a. Replace int() with float() and keep the same condition.
b. Remove the condition num % 2 == 0.
c. Use num / 2 == 0 instead of the modulus operator (%).
d. Remove the input and hardcode the value.

**Solution:** a. Replace int() with float() and keep the same condition.

3. Write a program to find area of circle.

**Solution:**

> def area_circle(r):
>     return 3.14 * r * r
> 
> # Example usage (not required in the answer, but good for testing)
> 
> radius = float(input("Enter radius: "))
> print("Area =", area_circle(radius))
4. Write a Python program using try-except to handle ValueError when a user enters a non-numeric value.

**Solution:**

> try:
>     num_input = input("Enter a number: ")
>     num = int(num_input)
>     print("You entered:", num)
> except ValueError:
>     print("Invalid input! Please enter a numeric value.")