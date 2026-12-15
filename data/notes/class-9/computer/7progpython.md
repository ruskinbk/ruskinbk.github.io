# Introduction to Programming Languages
A programming language is a set of instructions, commands, and syntax used by programmers to communicate with a computer. Just like humans use languages like Nepali or English to communicate, computers understand instructions given in programming languages. These languages allow us to create software, applications, and websites by telling the computer exactly what to do, step by step.

## Types of Programming Languages
Programming languages are broadly categorized into two main types:

- Low-Level Languages: These languages are very close to how a computer's hardware operates. They are difficult for humans to understand and write but are executed very quickly by the computer.
    - Machine Language: This is the most basic language, consisting of binary code (0s and 1s) that the computer's CPU can directly understand. It is machine-dependent.
    - Assembly Language: This uses mnemonics (short codes like ADD, MOV) instead of binary digits, making it slightly easier to read than machine language. However, it still requires an assembler to translate it into machine code and is also machine-dependent.
- High-Level Languages: These languages are designed to be user-friendly and closer to human language (English). They are easier to write, read, and maintain, but require a translator (compiler or interpreter) to convert them into machine code before the computer can execute them. Examples include Python, Java, C++, and JavaScript.

## Programming Tools: Flowchart and Algorithm
Before writing a program, it's essential to plan the solution. Algorithms and flowcharts are two common tools used for this purpose.

- Algorithm: An algorithm is a step-by-step procedure or a set of well-defined instructions to solve a specific problem. It is written in plain English or pseudocode and is independent of any programming language.
- Flowchart: A flowchart is a graphical representation of an algorithm or a process. It uses standard symbols to depict the sequence of operations, decisions, and data flow in a program. Flowcharts help in visualizing the program logic and identifying potential errors before coding.

# Introduction to Coding, Testing, and Debugging
- Coding: Coding is the process of writing instructions for a computer in a specific programming language. It involves translating the logic developed in an algorithm or flowchart into actual program statements.

- Testing: After writing a program, it's crucial to test it to ensure it works as expected and produces the correct output for various inputs. Testing involves running the program with different scenarios to find errors.

- Debugging: Debugging is the process of identifying and fixing errors (bugs) in a computer program. Errors can be syntax errors (mistakes in grammar of the language) or logical errors (program runs but produces incorrect output).

# Compiler and Interpreter
Both compilers and interpreters are language translators that convert high-level programming code into machine code that the computer can understand. However, they work differently:

- Compiler: A compiler translates the entire source code of a program into machine code (an executable file) before the program runs. If there are any errors, the compiler reports them all at once after the entire compilation process. Compiled programs generally run faster.

- Interpreter: An interpreter translates and executes the source code line by line. If an error is encountered, the interpreter stops execution at that line and reports the error. Python is an interpreted language, which makes it easier for debugging and development, though it might be slightly slower than compiled languages.

# Introduction to Python Programming
Python is a high-level, interpreted, general-purpose programming language known for its simplicity and readability. It was created by Guido van Rossum and first released in 1991. Python's design philosophy emphasizes code readability with its use of significant indentation. It supports multiple programming paradigms, including object-oriented, imperative, and functional programming.

Key Features of Python:

- Easy to Learn: Simple syntax similar to English.
- Free and Open Source: Can be used and distributed freely.
- Portable: Runs on various operating systems (Windows, macOS, Linux).
- Extensible: Can be integrated with other languages.
- Large Standard Library: Provides many modules and functions for various tasks.

Basic Syntaxes
Python's syntax is designed to be readable. Key aspects include:

- Indentation: Python uses indentation (whitespace) to define blocks of code (e.g., inside loops, conditional statements, or functions), unlike other languages that use curly braces. Consistent indentation is crucial.
- Comments: Lines starting with # are comments and are ignored by the interpreter. They are used to explain the code.
- Statements: Each line of code typically represents a statement.

### I/O Statements and String Formatting
- Input (input() function): Used to take input from the user.
- Output (print() function): Used to display output on the console.
- String Formatting: Used to embed variables or expressions inside a string. f-strings (formatted string literals) are a modern and convenient way to do this.

```
# Example of I/O statements and string formatting
name = input("Enter your name: ")
age = int(input("Enter your age: ")) # Convert input to integer

print(f"Hello, {name}! You are {age} years old.")
print("In 5 years, you will be", age + 5, "years old.")
```

Output:
```
Enter your name: Ram
Enter your age: 15
Hello, Ram! You are 15 years old.
In 5 years, you will be 20 years old.
```

### Data Types and Variables
A variable is a named storage location that holds a value. In Python, you don't need to declare the type of a variable explicitly; Python infers it based on the value assigned.

Common Data Types:

- Integer (`int`): Whole numbers (e.g., 10, -5, 100).
- Float (`float`): Decimal numbers (e.g., 3.14, -0.5, 2.0).
- String (`str`): Sequence of characters enclosed in single or double quotes (e.g., "Hello", 'Python').
- Boolean (`bool`): Represents truth values, either `True` or `False`.

```
# Example of data types and variables
student_name = "Sita Dahal" # string
student_age = 14            # integer
student_height = 1.55       # float
is_enrolled = True          # boolean

print(f"Name: {student_name}, Type: {type(student_name)}")
print(f"Age: {student_age}, Type: {type(student_age)}")
print(f"Height: {student_height}, Type: {type(student_height)}")
print(f"Enrolled: {is_enrolled}, Type: {type(is_enrolled)}")
```

Output:
```
Name: Sita Dahal, Type: <class 'str'>
Age: 14, Type: <class 'int'>
Height: 1.55, Type: <class 'float'>
Enrolled: True, Type: <class 'bool'>
```

### Concept of Type Casting
Type casting (or type conversion) is the process of converting a value from one data type to another. Python provides built-in functions like `int()`, `float()`, and `str()` for this purpose.

```
# Example of type casting
num_str = "123"
num_int = int(num_str) # Converts string to integer
print(f"String to int: {num_int}, Type: {type(num_int)}")

num_float = float(num_int) # Converts integer to float
print(f"Int to float: {num_float}, Type: {type(num_float)}")

float_val = 9.81
str_val = str(float_val) # Converts float to string
print(f"Float to string: {str_val}, Type: {type(str_val)}")
```
Output:
```
String to int: 123, Type: <class 'int'>
Int to float: 123.0, Type: <class 'float'>
Float to string: 9.81, Type: <class 'str'>
```

### Operators and Expressions
Operators are special symbols that perform operations on values and variables. An expression is a combination of values, variables, and operators that evaluates to a single value.

#### 1. Arithmetic Operators
Perform mathematical calculations.

|-----------|-----------------------------------|-------------------|
| Operator	| Description	                    | Example           |
| `+`	        | Addition	                        | `5 + 2` gives `7`    |
| `-`	        | Subtraction	                    | `5 - 2` gives `3`     |
| `*`	        | Multiplication	                | `5 * 2` gives `10`    |
| `/`	        | Division (float result)	        | `5 / 2` gives `2.5`   |
| `//`	    | Floor Division (integer result)	| `5 // 2` gives `2`    |
| `%`	        | Modulus (remainder)	            | `5 % 2` gives `1`    |
| `**`	    | Exponentiation (power)	        | `5 ** 2` gives `25`   |
|-----------|-----------------------------------|-------------------|

#### 2. Relational (Comparison) Operators
Compare two values and return True or False.

|-----------|-----------------------------------|-------------------|
| Operator	| Description	| Example |
| ==	| Equal to	| 5 == 5 gives True |
| !=	| Not equal to	| 5 != 2 gives True |
| >	| Greater than	| 5 > 2 gives True |
| <	| Less than	| 5 < 2 gives False |
| >=	| Greater than or equal to	| 5 >= 5 gives True |
| <=	| Less than or equal to	| 5 <= 2 gives False |
|-----------|-----------------------------------|-------------------|

#### 3. Assignment Operators
Assign values to variables.

|-----------|-----------------------------------|-------------------|
| Operator	| Description	| Example |
| =	| Assigns value from right to left	| x = 10 |
| +=	| Add and assign | (x = x + y)	x += 5 |
| -=	| Subtract and assign | (x = x - y)	x -= 3 |
| *=	| Multiply and assign | (x = x * y)	x *= 2 |
| /=	| Divide and assign | (x = x / y)	x /= 4 |
|-----------|-----------------------------------|-------------------|

#### 4. Bitwise Operators

#### 5. Logical Operators
Combine conditional statements.

|-----------|-----------------------------------|-------------------|
| Operator	| Description	Example |
| and	| Returns True if both statements are true	| (5 > 2) and (5 < 10) gives True |
| or	| Returns True if one of the statements is true	| (5 > 10) or (5 < 10) gives True |
| not	| Reverses the result, returns False if the result is true	| not(5 > 10) gives True |
|-----------|-----------------------------------|-------------------|

#### 6. Membership Operators

#### 7. Operators Precedence

```
# Example demonstrating various operators
a = 10
b = 3

# Arithmetic
print(f"Addition: {a + b}")
print(f"Division: {a / b}")

# Relational
print(f"Is a greater than b? {a > b}")

# Logical
c = True
d = False
print(f"c and d: {c and d}")

# Assignment
x = 7
x += 3 # x is now 10
print(f"x after +=: {x}")
```

Output:
```
Addition: 13
Division: 3.3333333333333335
Is a greater than b? True
c and d: False
x after +=: 10
```

### Conditional Statements (if, elif, else)
Conditional statements allow your program to make decisions based on certain conditions. Python uses `if`, `elif` (else if), and `else`.

`if`: Executes a block of code if its condition is true.
`elif`: (Optional) Stands for "else if". Checks another condition if the preceding `if` or `elif` conditions were false.
`else`: (Optional) Executes a block of code if none of the preceding `if` or `elif` conditions were true.

```
# Example of conditional statements
score = int(input("Enter student's score: "))

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"The student's grade is: {grade}")
```

Output (example with score 75):
```
Enter student's score: 75
The student's grade is: C
```

### Iteration (for and while loops)
Loops are used to execute a block of code repeatedly. Python provides for and while loops.

#### 1. `for` loop
Used for iterating over a sequence (like a list, tuple, string, or range).

```
# Example of a for loop
print("Counting from 1 to 5:")
for i in range(1, 6): # range(start, stop) generates numbers up to (stop-1)
    print(i)

print("\nIterating through a list of fruits:")
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
```

Output:
```
Counting from 1 to 5:
1
2
3
4
5

Iterating through a list of fruits:
apple
banana
cherry
```

#### 2. `while` loop
Executes a block of code as long as a condition is true.
```
# Example of a while loop
count = 1
print("Counting with while loop:")
while count <= 5:
    print(count)
    count += 1 # Increment count to eventually make the condition false
```

Output:
```
Counting with while loop:
1
2
3
4
5
```

### List and Dictionary
#### 1. List
A list is an ordered, mutable (changeable) collection of items. Lists are defined using square brackets `[]`.

```
# Example of a List
my_list = ["apple", "banana", "cherry", 10, 20.5]
print(f"Original list: {my_list}")

# Accessing elements
print(f"First element: {my_list}")
print(f"Last element: {my_list[-1]}")

# Modifying elements
my_list = "orange"
print(f"Modified list: {my_list}")

# Adding elements
my_list.append("grape")
print(f"List after append: {my_list}")

# Length of list
print(f"Length of list: {len(my_list)}")
```

Output:
```
Original list: ['apple', 'banana', 'cherry', 10, 20.5]
First element: apple
Last element: 20.5
Modified list: ['orange', 'banana', 'cherry', 10, 20.5]
List after append: ['orange', 'banana', 'cherry', 10, 20.5, 'grape']
Length of list: 6
```

#### 2. Dictionary
A dictionary is an unordered, mutable collection of key-value pairs. Dictionaries are defined using curly braces `{}`.

```
# Example of a Dictionary
student_info = {
    "name": "Hari Prasad",
    "age": 16,
    "grade": 9,
    "city": "Kathmandu"
}
print(f"Student information: {student_info}")

# Accessing values
print(f"Student's name: {student_info["name"]}")

# Modifying values
student_info["age"] = 17
print(f"Updated age: {student_info["age"]}")

# Adding new key-value pairs
student_info["school"] = "Shree Secondary School"
print(f"Info after adding school: {student_info}")

# Getting all keys
print(f"All keys: {student_info.keys()}")

# Getting all values
print(f"All values: {student_info.values()}")
```

Output:
```
Student information: {'name': 'Hari Prasad', 'age': 16, 'grade': 9, 'city': 'Kathmandu'}
Student's name: Hari Prasad
Updated age: 17
Info after adding school: {'name': 'Hari Prasad', 'age': 17, 'grade': 9, 'city': 'Kathmandu', 'school': 'Shree Secondary School'}
All keys: dict_keys(['name', 'age', 'grade', 'city', 'school'])
All values: dict_values(['Hari Prasad', 17, 9, 'Kathmandu', 'Shree Secondary School'])
```

### Use of Library Functions: String and Mathematical Functions
Python has many built-in functions and methods, and additional functions can be accessed by importing modules (like the math module).

#### String Functions:

- `len()`: Returns the length of a string.
- `.upper()`: Converts a string to uppercase.
- `.lower()`: Converts a string to lowercase.
- `.center(width, fillchar)`: Centers the string within a specified width.

#### Numeric and Mathematical Functions:

- `sum()`: Returns the sum of all items in an iterable.
- `pow(base, exp)`: Returns base raised to the power of exp.
- `round(number, decimals)`: Rounds a number to a specified number of decimal places.
- `abs()`: Returns the absolute value of a number.
- `math.sqrt()`: Returns the square root of a number (requires import math).
- `int()`: Converts to integer.

```
import math

# String functions
text = "python programming"
print(f"Original string: {text}")
print(f"Length: {len(text)}")
print(f"Uppercase: {text.upper()}")
print(f"Lowercase: {text.lower()}")
print(f"Centered: {text.center(30, '-')}")

# Numeric and mathematical functions
numbers =
print(f"\nSum of numbers: {sum(numbers)}")

num = -15.75
print(f"Absolute value of {num}: {abs(num)}")
print(f"Rounded {num} to 1 decimal: {round(num, 1)}")

base = 2
exponent = 3
print(f"{base} to the power of {exponent}: {pow(base, exponent)}")

square_num = 64
print(f"Square root of {square_num}: {math.sqrt(square_num)}")

float_to_int = 12.9
print(f"Float {float_to_int} converted to int: {int(float_to_int)}")
```

Output:
```
Original string: python programming
Length: 18
Uppercase: PYTHON PROGRAMMING
Lowercase: python programming
Centered: ------python programming------

Sum of numbers: 100
Absolute value of -15.75: 15.75
Rounded -15.75 to 1 decimal: -15.8
2 to the power of 3: 8
Square root of 64: 8.0
Float 12.9 converted to int: 12
```
