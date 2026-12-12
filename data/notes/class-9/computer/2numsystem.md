# Concept of Number System
A number system is a way of representing numbers. In our daily lives, we primarily use the decimal number system. However, computers use a different system called the binary number system. Understanding various number systems and how to convert between them is essential in computer science.

The base or radix of a number system determines the total number of unique digits (including zero) used in that system. For example:

- Decimal Number System (Base-10): Uses 10 digits (0-9). Each position represents a power of 10.
- Binary Number System (Base-2): Uses 2 digits (0 and 1). Each position represents a power of 2. This is the native language of computers.
- Octal Number System (Base-8): Uses 8 digits (0-7). Each position represents a power of 8.
- Hexadecimal Number System (Base-16): Uses 16 digits (0-9 and A-F, where A=10, B=11, C=12, D=13, E=14, F=15). Each position represents a power of 16.

## Binary Calculation: Addition and Subtraction
Computers perform all arithmetic operations using binary numbers. Let's look at the rules for binary addition and subtraction.

### Binary Addition Rules:
- 0 + 0 = 0
- 0 + 1 = 1
- 1 + 0 = 1
- 1 + 1 = 0 (with a carry of 1 to the next position)
- 1 + 1 + 1 = 1 (with a carry of 1 to the next position)

#### Example: Binary Addition
Add (1011)₂ and (110)₂

```
  1011₂
+ 0110₂
-------
 10001₂
 
```

#### Step-by-step:

1. Rightmost column: 1 + 0 = 1
2. Second column from right: 1 + 1 = 0, carry 1
3. Third column from right: 0 + 1 + (carry)1 = 0, carry 1
4. Fourth column from right: 1 + 0 + (carry)1 = 0, carry 1
5. Final carry: 1
6. Result: (10001)₂

### Binary Subtraction Rules:
0 - 0 = 0
1 - 0 = 1
1 - 1 = 0
0 - 1 = 1 (with a borrow of 1 from the next position)

#### Example: Binary Subtraction
Subtract (101)₂ from (1011)₂

```
  1011₂
- 0101₂
-------
  0110₂
```

#### Step-by-step:

1. Rightmost column: 1 - 1 = 0
2. Second column from right: 1 - 0 = 1
3. Third column from right: 0 - 1. We need to borrow from the next position. The leftmost '1' becomes '0', and the '0' becomes '10' (binary for 2). So, 10 - 1 = 1.
4. Fourth column from right: The '1' became '0' due to borrowing. So, 0 - 0 = 0.
5. Result: (0110)₂ or (110)₂

# Number Conversion
Converting numbers between different bases is a critical skill. Let's look at the common conversions.

## 1. Decimal to Binary, Octal, Hexadecimal Conversion
To convert a decimal number to another base, we use the division-remainder method. Divide the decimal number by the target base, note the remainder, and repeat with the quotient until the quotient is zero. The result is read from the last remainder upwards.

#### Example: Decimal to Binary
Convert (19)₁₀ to Binary.

```
19 / 2 = 9  Remainder 1
 9 / 2 = 4  Remainder 1
 4 / 2 = 2  Remainder 0
 2 / 2 = 1  Remainder 0
 1 / 2 = 0  Remainder 1
```

Reading remainders from bottom to top: (10011)₂

#### Example: Decimal to Octal
Convert (105)₁₀ to Octal.

```
105 / 8 = 13  Remainder 1
 13 / 8 = 1   Remainder 5
  1 / 8 = 0   Remainder 1
```

Reading remainders from bottom to top: (151)₈

#### Example: Decimal to Hexadecimal
Convert (254)₁₀ to Hexadecimal.

```
254 / 16 = 15  Remainder 14 (E)
 15 / 16 = 0   Remainder 15 (F)
```
Reading remainders from bottom to top: (FE)₁₆

## 2. Binary, Octal, Hexadecimal to Decimal Conversion
To convert a number from any base to decimal, multiply each digit by its positional weight (base raised to the power of its position) and sum the results. The position starts from 0 for the rightmost digit, increasing to the left.

#### Example: Binary to Decimal
Convert (10011)₂ to Decimal.
```
(1 × 2⁴) + (0 × 2³) + (0 × 2²) + (1 × 2¹) + (1 × 2⁰)
= (1 × 16) + (0 × 8) + (0 × 4) + (1 × 2) + (1 × 1)
= 16 + 0 + 0 + 2 + 1
= (19)₁₀
```
#### Example: Octal to Decimal
Convert (151)₈ to Decimal.
```
(1 × 8²) + (5 × 8¹) + (1 × 8⁰)
= (1 × 64) + (5 × 8) + (1 × 1)
= 64 + 40 + 1
= (105)₁₀
```

#### Example: Hexadecimal to Decimal
Convert (FE)₁₆ to Decimal.
```
(F × 16¹) + (E × 16⁰)
= (15 × 16) + (14 × 1)
= 240 + 14
= (254)₁₀
```

## 3. Binary to Hexadecimal and vice versa
These conversions are simpler because 16 is a power of 2 (2⁴ = 16). This means 4 binary digits can represent one hexadecimal digit.

#### Example: Binary to Hexadecimal
Convert (11010110)₂ to Hexadecimal.

- Group the binary digits into sets of four from right to left. Add leading zeros if necessary. 1101 0110
- Convert each group of four binary digits to its hexadecimal equivalent. 1101₂ = D₁₆ 0110₂ = 6₁₆
- Combine the hexadecimal digits. Result: (D6)₁₆

#### Example: Hexadecimal to Binary
Convert (A5)₁₆ to Binary.

- Convert each hexadecimal digit to its 4-bit binary equivalent. A₁₆ = 1010₂ 5₁₆ = 0101₂
- Combine the binary groups. Result: (10100101)₂