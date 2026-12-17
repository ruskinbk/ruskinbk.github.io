
## Introduction to Computer Systems
A computer system is a collection of interconnected components that work together to perform tasks. It includes both hardware (physical components) and software (programs and data).

- Definition: A computer system is an electronic device that accepts data as input, processes it, stores it, and produces information as output.
- Features:
    - Speed: Computers can process data at incredibly high speeds.
    - Accuracy: They perform calculations and operations with high precision, minimizing errors.- Diligence: Computers can perform repetitive tasks tirelessly without losing concentration or accuracy.
    - Versatility: A computer can perform a wide range of tasks, from complex calculations to playing games.
    - Storage Capacity: Computers can store vast amounts of data and information for future use.
    - Reliability: Modern computers are highly reliable and can operate for long periods without failure.

- Application Areas: Computers are used in almost every field imaginable, including:
    - Education: E-learning, research, online classes.
    - Business: Accounting, inventory management, data analysis, e-commerce.
    - Banking: Online transactions, ATM services, record keeping.
    - Healthcare: Patient monitoring, diagnostics, medical research.
    - Entertainment: Gaming, movies, music production.
    - Communication: Email, social media, video conferencing.
    - Government: Record management, public services, defense.
    - Engineering and Design: CAD/CAM, simulations, architectural design.

## Functions of a Computer System: IPOS Cycle
The fundamental operations of a computer system are often described by the IPOS cycle: Input, Process, Output, and Storage.
    - Input: The process of feeding data and instructions into the computer system. Input devices like keyboards and mice are used for this purpose.
    - Process: The operation of converting raw data into meaningful information. This is performed by the Central Processing Unit (CPU).
    - Output: The result obtained after processing the input data. Output devices like monitors and printers display this information.
    - Storage: The function of saving data and instructions permanently or temporarily for future use. Memory and storage devices handle this.

## Basic Block Diagram of a Computer System:

A simple block diagram illustrates these functions:

```text

+-----------------+     +-----------------+     +-----------------+
|   Input Unit    | ---> |Processing Unit| ---> |   Output Unit   |
| (e.g., Keyboard)|      |    (CPU)      |      | (e.g., Monitor) |
+-----------------+     +-----------------+     +-----------------+
                           ^           |
                           |           |
                           |           v
                        +------------------+
                        |   Storage Unit   |
                        | (e.g., Hard Disk)|
                        +------------------+
```

### Input Devices
Input devices are hardware components that allow users to enter data and instructions into a computer.

- Mouse: A pointing device used to control the cursor on the screen and select items.
- Keyboard: The primary text input device, used to type letters, numbers, and symbols.
- Joystick: A pointing device primarily used for gaming and controlling machines.
- Microphone: Converts sound waves into electrical signals for inputting audio.
- Scanner: Converts physical documents or images into digital format.
- Webcam: A digital camera connected to a computer, used for video calls and recording.
- Touchscreen: A display screen that responds to touch input, found in smartphones, tablets, and some laptops.
- Touchpad: A flat surface on laptops that acts as a pointing device, replacing a mouse.

### Central Processing Unit (CPU)
The CPU is often called the "brain" of the computer. It performs all the processing and controls the operations of other components.

- Function: The CPU executes instructions, performs calculations, and manages the flow of data within the computer system.
- Components of the CPU:
    - Control Unit (CU): Manages and coordinates all the components of the computer system. It fetches instructions from memory, decodes them, and directs the execution of operations.
    - Arithmetic Logic Unit (ALU): Performs all arithmetic operations (addition, subtraction, multiplication, division) and logical operations (comparisons like greater than, less than, equal to).
    - Memory Unit (Registers): Small, high-speed storage locations within the CPU that temporarily hold data and instructions during processing.

### Motherboard and Data Bus
The motherboard is the main circuit board of a computer, acting as the central communication backbone.

- Motherboard's Role: It connects all the computer's components, including the CPU, memory, storage devices, and expansion cards, allowing them to communicate with each other. It provides electrical power and communication pathways.
- Data Bus: A data bus is a set of parallel wires or conductors that carry data between different components of a computer.
- Importance in Data Transfer: The data bus is crucial for transferring data between the CPU, memory, and input/output devices. A wider data bus allows more data to be transferred simultaneously, leading to faster performance.

### Memory (Primary and Secondary)
Memory is where the computer stores data and instructions. It can be broadly categorized into primary and secondary memory.

- Definition and Function of Memory: Memory is a storage area where data and instructions are kept for processing. It allows the CPU to access information quickly.
- Units of Memory Measurement:
    - Bit (Binary Digit) - Smallest unit (0 or 1)
    - Byte (8 bits)
    - Kilobyte (KB) - 1024 Bytes
    - Megabyte (MB) - 1024 KB
    - Gigabyte (GB) - 1024 MB
    - Terabyte (TB) - 1024 GB

Types of Memory:
#### Primary Memory (Main Memory):

- Definition: Directly accessible by the CPU. It is volatile, meaning data is lost when the power is turned off.
- Examples:
    - RAM (Random Access Memory): Volatile memory used to temporarily store data and programs that the CPU is currently using. It allows fast read/write operations.
    - ROM (Read Only Memory): Non-volatile memory that stores essential startup instructions (BIOS/UEFI) that cannot be easily altered. Data persists even when power is off.
    - Cache Memory: A very small, extremely fast memory located between the CPU and RAM. It stores frequently accessed data to speed up processing.
    - Registers: Smallest and fastest storage areas within the CPU itself, used to hold data and instructions during immediate processing.

#### Secondary Memory (Auxiliary Memory/Storage Devices):

- Definition: Non-volatile memory used for permanent storage of large amounts of data. It is not directly accessible by the CPU and is slower than primary memory.
- Examples:
    - HDD (Hard Disk Drive): Traditional magnetic storage device for long-term storage of operating systems, applications, and user data.
    - SSD (Solid State Drive): Modern storage device that uses flash memory. It is faster, more durable, and quieter than HDDs.
    - Optical Discs (CD/DVD/Blu-ray): Use lasers to read and write data. Used for software distribution, multimedia, and backups.
    - Flash Memory (USB Drives, Memory Cards): Portable, non-volatile storage devices used for transferring and storing data.

Comparison of Primary and Secondary Memory:
|---------------|-----------------------|------------------|
| Feature	    | Primary Memory	    | Secondary Memory |
|---------------|-----------------------|------------------|
| Access by CPU	| Directly accessible	| Not directly accessible (accessed via I/O channels) |
|---------------|-----------------------|------------------|
| Volatility | Volatile (data lost on power off) | Non-volatile (data persists on power off) |
|---------------|-----------------------|------------------|
| Speed         | Faster	            | Slower |
|---------------|-----------------------|------------------|
| Capacity	    |Smaller (GBs)	        | Larger (TBs) |
|---------------|-----------------------|------------------|
| Cost	        | More expensive per GB	| Less expensive per GB |
|---------------|-----------------------|------------------|
| Examples	    | RAM, ROM, Cache, Registers	| HDD, SSD, CD/DVD, USB Drive |
|---------------|-----------------------|------------------|

### Output Devices
Output devices present the processed data (information) from the computer to the user. They convert electronic signals into a human-understandable form.

- Display Units:
    - LED Monitor (Light Emitting Diode): Uses LEDs for backlighting, offering better contrast and energy efficiency.
    - LCD Monitor (Liquid Crystal Display): Uses liquid crystals and a backlight to produce images.
- Printers: Produce hard copies of electronic documents.
    - Laser Printer: Uses a laser beam to create images on a drum, then transfers toner to paper. Known for high speed and quality.
    - Ink-jet Printer: Sprays tiny droplets of ink onto paper. Good for color printing and photos.
    - Dot-matrix Printer: Uses pins to strike an ink ribbon, creating characters as a series of dots. Slower and noisier, often used for multi-part forms.
    - 3D Printer: Builds three-dimensional objects layer by layer from a digital design.
- Speaker: Produces audio output from the computer.

### Ports
Ports are connection points on a computer that allow peripheral devices to be connected and communicate with the system. They facilitate the exchange of data and power between the computer and external devices.
- Types of Ports:
    - USB (Universal Serial Bus) / Type C: Versatile ports used for connecting a wide range of devices like keyboards, mice, printers, flash drives, and charging devices. Type C is reversible and supports higher data transfer rates and power delivery.
    - HDMI (High-Definition Multimedia Interface): Transmits high-definition video and audio signals between devices like monitors, TVs, and projectors.
    - VGA (Video Graphics Array): An older standard for connecting monitors, transmitting analog video signals.
    - Ethernet Port: Used for wired network connections, allowing the computer to connect to a local area network (LAN) or the internet.
    - Audio Port (3.5mm Jack): Used to connect headphones, speakers, and microphones.

## Computer Software
Software is a set of instructions, data, or programs used to operate computers and execute specific tasks. It is the intangible part of a computer system. Software tells the hardware what to do. Without software, hardware is just a collection of inert components.

Types of Software:
- System Software: Manages and controls the computer hardware and provides a platform for application software to run. Examples: Operating Systems (Windows, macOS, Linux, Android), Device Drivers, Utility Software.
- Application Software: Designed to perform specific tasks for the user. Examples: Word processors (Microsoft Word), Spreadsheets (Microsoft Excel), Web browsers (Google Chrome), Gaming software, Photo editors (Adobe Photoshop).
    - Open Source Software: Software whose source code is freely available and can be modified and distributed by anyone. It promotes collaboration and transparency. Examples: Linux, Firefox, VLC Media Player.
    - Proprietary Software: Software that is owned by an individual or a company, and its source code is usually kept secret. Users typically need to purchase a license to use it. Examples: Microsoft Windows, Microsoft Office, Adobe Photoshop.

Comparison of System Software and Application Software:

|---------------|-----------------------|------------------|
| Feature	| System Software	| Application Software |
|---------------|-----------------------|------------------|
| Purpose	| Manages hardware, provides platform for apps	| Performs specific tasks for users |
|---------------|-----------------------|------------------|
| Dependency	| Essential for computer operation	| Requires system software to run |
|---------------|-----------------------|------------------|
| User Interaction	| Less direct interaction with user	| Direct interaction with user for tasks |
|---------------|-----------------------|------------------|
| Installation	| Usually installed first	| Installed as per user needs |
|---------------|-----------------------|------------------|
| Examples	| Operating Systems, Device Drivers	| Word Processors, Web Browsers, Games |
|---------------|-----------------------|------------------|

## Introduction to Mobile and Web Application
- Mobile Application (Mobile App): Software designed to run on smartphones, tablets, and other mobile devices. They are typically downloaded from app stores. Examples: Facebook App, TikTok, Khalti, eSewa.
- Web Application (Web App): Software that runs on a web browser. Users access them over the internet without needing to download and install them on their devices. Examples: Google Docs, Gmail, Facebook (accessed via browser), Online Banking portals.