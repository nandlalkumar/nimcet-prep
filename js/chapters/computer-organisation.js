/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Computer Basics & Organisation
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'computer', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'computer',
        unit: 'organisation',
        durationMin: 75,
        blurb: 'Architecture, generations, software categories, translators and operating systems across 100 questions — the largest and most frequently examined unit in the section.',
        questions: [

            /* ---------- CPU organisation and registers (1-9) ---------- */

            Q('Computer Basics & Organisation', 'CPU stands for:', ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Unit', 'Control Processing Unit'], 0,
                'The processor that fetches and executes instructions.'),

            Q('Computer Basics & Organisation', 'Arithmetic and logical operations in a computer are performed by the:', ['Arithmetic logic unit', 'Control unit', 'Program counter', 'Main memory'], 0,
                'The ALU carries out addition, subtraction and logical comparisons.'),

            Q('Computer Basics & Organisation', 'The unit that directs and coordinates the operation of all other units of the CPU is the:', ['Control unit', 'Arithmetic logic unit', 'Cache memory', 'Input unit'], 0,
                'The control unit decodes instructions and issues the control signals that drive the datapath.'),

            Q('Computer Basics & Organisation', 'The register that holds the address of the next instruction to be executed is the:', ['Program counter', 'Accumulator', 'Instruction register', 'Memory buffer register'], 0,
                'The program counter is incremented after each fetch so that execution proceeds in sequence.'),

            Q('Computer Basics & Organisation', 'The register that holds the instruction currently being decoded and executed is the:', ['Instruction register', 'Program counter', 'Memory address register', 'Accumulator'], 0,
                'The instruction register stores the opcode and operand fields for the control unit to decode.'),

            Q('Computer Basics & Organisation', 'The accumulator is best described as:', ['A register that holds an operand and receives the result of ALU operations', 'A register that holds the address of the next instruction', 'A buffer between the keyboard and the CPU', 'A region of secondary storage'], 0,
                'Intermediate arithmetic and logic results are accumulated in this register.'),

            Q('Computer Basics & Organisation', 'The register that holds the address of the memory location currently being accessed is the:', ['Memory address register', 'Memory buffer register', 'Instruction register', 'Program counter'], 0,
                'The memory address register drives the address bus during a memory read or write.'),

            Q('Computer Basics & Organisation', 'The memory buffer register, also called the memory data register, holds:', ['The data being read from or written to memory', 'The address of the memory location being accessed', 'The opcode of the current instruction', 'The list of ready processes'], 0,
                'It is the temporary staging point for data moving over the data bus.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT a CPU register?', ['Hard disk sector', 'Accumulator', 'Program counter', 'Instruction register'], 0,
                'A sector is a physical division of a disk surface, not a storage location inside the processor.'),

            /* ---------- Instruction cycle (10-13) ---------- */

            Q('Computer Basics & Organisation', 'The correct order of the basic instruction cycle is:', ['Fetch, decode, execute', 'Decode, fetch, execute', 'Execute, fetch, decode', 'Fetch, execute, decode'], 0,
                'The CPU brings the instruction in, interprets it, and then carries it out.'),

            Q('Computer Basics & Organisation', 'During the fetch phase of the instruction cycle, the instruction read from memory is placed in the:', ['Instruction register', 'Accumulator', 'Stack pointer', 'Memory address register'], 0,
                'The fetched instruction is held in the instruction register ready for decoding.'),

            Q('Computer Basics & Organisation', 'Interpreting the opcode of an instruction in order to determine the operation required takes place during the:', ['Decode phase', 'Fetch phase', 'Booting phase', 'Compilation phase'], 0,
                'The control unit decodes the opcode and generates the corresponding control signals.'),

            Q('Computer Basics & Organisation', 'The technique of overlapping the fetch, decode and execute stages of successive instructions is called:', ['Pipelining', 'Multiprogramming', 'Spooling', 'Paging'], 0,
                'Pipelining keeps several instructions in different stages at the same time to raise throughput.'),

            /* ---------- Buses (14-17) ---------- */

            Q('Computer Basics & Organisation', 'The bus that carries the memory location being referenced by the CPU is the:', ['Address bus', 'Data bus', 'Control bus', 'Power bus'], 0,
                'The address bus conveys the address of the memory or input/output location to be accessed.'),

            Q('Computer Basics & Organisation', 'Which of the following buses is bidirectional?', ['Data bus', 'Address bus', 'Clock line', 'Power supply line'], 0,
                'Data travels both from memory to CPU and from CPU to memory, so the data bus is bidirectional.'),

            Q('Computer Basics & Organisation', 'Signals such as memory read, memory write and bus request are carried by the:', ['Control bus', 'Data bus', 'Address bus', 'Video bus'], 0,
                'The control bus carries the timing and command signals that coordinate the units.'),

            Q('Computer Basics & Organisation', 'If a CPU has a 16-bit address bus, the maximum number of distinct memory locations it can address directly is:', ['65,536', '16,384', '32,768', '1,048,576'], 0,
                '2<sup>16</sup> = 65,536 unique addresses.'),

            /* ---------- Von Neumann architecture (18-21) ---------- */

            Q('Computer Basics & Organisation', 'The stored-program concept means that:', ['Both instructions and data are held in the same main memory', 'Programs are permanently stored in ROM only', 'Programs are supplied on punched cards each time', 'Instructions are stored only in CPU registers'], 0,
                'In the von Neumann model a program resides in memory alongside the data it operates on.'),

            Q('Computer Basics & Organisation', 'The stored-program concept is credited to:', ['John von Neumann', 'Charles Babbage', 'Blaise Pascal', 'Herman Hollerith'], 0,
                'Von Neumann described the design in the 1945 EDVAC report.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT a component of the classical von Neumann architecture?', ['Cache coherence unit', 'Memory unit', 'Control unit', 'Arithmetic logic unit'], 0,
                'The classical model lists memory, ALU, control unit and input/output; caching is a later refinement.'),

            Q('Computer Basics & Organisation', 'An architecture that uses separate memories and separate buses for instructions and data is called:', ['Harvard architecture', 'Von Neumann architecture', 'Pipelined architecture', 'Distributed architecture'], 0,
                'Harvard architecture separates instruction and data storage, allowing both to be accessed at the same time.'),

            /* ---------- Classification of computers (22-26) ---------- */

            Q('Computer Basics & Organisation', 'A computer that works on continuously varying physical quantities such as voltage, pressure or temperature is called:', ['Analog computer', 'Digital computer', 'Hybrid computer', 'Personal computer'], 0,
                'Analog computers represent data as continuous physical magnitudes rather than as discrete digits.'),

            Q('Computer Basics & Organisation', 'A hybrid computer is one that:', ['Combines the features of both analog and digital computers', 'Uses two processors of the same type', 'Runs two operating systems at the same time', 'Uses only optical storage media'], 0,
                'Hybrid machines accept analog inputs, convert them to digital form and then process them digitally.'),

            Q('Computer Basics & Organisation', 'Which of the following is the most powerful category of computer in terms of raw processing speed?', ['Supercomputer', 'Mainframe computer', 'Minicomputer', 'Microcomputer'], 0,
                'Supercomputers are built for maximum computational throughput, as in weather modelling and simulation.'),

            Q('Computer Basics & Organisation', 'A large computer designed to support hundreds of simultaneous users and very high volume transaction processing is called a:', ['Mainframe computer', 'Microcomputer', 'Laptop computer', 'Embedded controller'], 0,
                'Mainframes emphasise reliability and input/output throughput for bulk transaction work.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT a characteristic of a computer?', ['Creativity', 'Speed', 'Accuracy', 'Diligence'], 0,
                'A computer has no originality of its own; it only carries out the instructions given to it.'),

            /* ---------- Generations of computers (27-31) ---------- */

            Q('Computer Basics & Organisation', 'The main electronic component used in first generation computers was the:', ['Vacuum tube', 'Transistor', 'Integrated circuit', 'Microprocessor'], 0,
                'First generation machines of the 1940s and 1950s used vacuum tubes for switching.'),

            Q('Computer Basics & Organisation', 'The second generation of computers is associated with which technology?', ['Transistors', 'Vacuum tubes', 'VLSI circuits', 'Artificial intelligence'], 0,
                'Transistors replaced vacuum tubes, making machines smaller, cheaper and more reliable.'),

            Q('Computer Basics & Organisation', 'Integrated circuits were first used in which generation of computers?', ['Third generation', 'First generation', 'Second generation', 'Fifth generation'], 0,
                'Third generation computers used small and medium scale integrated circuits.'),

            Q('Computer Basics & Organisation', 'The fourth generation of computers is characterised by the use of:', ['Microprocessors based on VLSI technology', 'Vacuum tubes', 'Discrete transistors', 'Punched cards'], 0,
                'VLSI put an entire CPU on a single chip, giving rise to the microcomputer.'),

            Q('Computer Basics & Organisation', 'The fifth generation of computers is chiefly associated with:', ['Artificial intelligence and parallel processing', 'Vacuum tube technology', 'Magnetic drum memory', 'Punched card input'], 0,
                'Fifth generation work focuses on AI, knowledge processing and massively parallel architectures.'),

            /* ---------- Software categories (32-37) ---------- */

            Q('Computer Basics & Organisation', 'An operating system is an example of:', ['System software', 'Application software', 'Utility hardware', 'A programming language'], 0,
                'System software manages the machine and provides a platform for application programs.'),

            Q('Computer Basics & Organisation', 'Which of the following is application software?', ['A word processor', 'A device driver', 'An assembler', 'An operating system'], 0,
                'Application software performs tasks that are directly useful to the end user.'),

            Q('Computer Basics & Organisation', 'Software permanently or semi-permanently stored in ROM and closely tied to a particular device is called:', ['Firmware', 'Freeware', 'Shareware', 'Middleware'], 0,
                'Firmware such as the BIOS provides low-level control of specific hardware.'),

            Q('Computer Basics & Organisation', 'A disk defragmenter is best classified as:', ['Utility software', 'Application software', 'A programming language', 'A device driver'], 0,
                'Utility programs maintain, analyse and optimise the computer system.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT system software?', ['Spreadsheet package', 'Operating system', 'Compiler', 'Device driver'], 0,
                'A spreadsheet is application software written for end-user tasks.'),

            Q('Computer Basics & Organisation', 'Software distributed together with its source code, which users are free to study and modify, is called:', ['Open source software', 'Shareware', 'Firmware', 'Proprietary software'], 0,
                'Open source licences grant the rights to read, modify and redistribute the source code.'),

            /* ---------- Language translators (38-44) ---------- */

            Q('Computer Basics & Organisation', 'A program that translates an entire high-level language source program into machine code before execution is called a:', ['Compiler', 'Interpreter', 'Assembler', 'Loader'], 0,
                'A compiler produces an object program, which is then executed separately.'),

            Q('Computer Basics & Organisation', 'A translator that converts and executes a high-level program one statement at a time is called a(n):', ['Interpreter', 'Compiler', 'Assembler', 'Linker'], 0,
                'An interpreter translates and runs each statement in turn and produces no object file.'),

            Q('Computer Basics & Organisation', 'An assembler translates:', ['Assembly language into machine language', 'High-level language into assembly language', 'Machine language into high-level language', 'Source code into flowcharts'], 0,
                'The assembler converts mnemonics and symbolic addresses into binary opcodes.'),

            Q('Computer Basics & Organisation', 'The program that combines several object modules and library routines into a single executable file is the:', ['Linker', 'Interpreter', 'Debugger', 'Text editor'], 0,
                'The linker resolves external references between separately compiled modules.'),

            Q('Computer Basics & Organisation', 'The system program that places an executable program into main memory and prepares it for execution is the:', ['Loader', 'Compiler', 'Assembler', 'Preprocessor'], 0,
                'The loader allocates memory and adjusts addresses before control is transferred to the program.'),

            Q('Computer Basics & Organisation', 'Which of the following is generally TRUE when a compiler is compared with an interpreter?', ['A compiled program usually executes faster than an interpreted one', 'An interpreter always produces a separate object file', 'A compiler translates only one statement at a time', 'An interpreter translates the whole program before running it'], 0,
                'Compilation is done once in advance, so no translation overhead remains at run time.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT a language translator?', ['Linker', 'Compiler', 'Interpreter', 'Assembler'], 0,
                'A linker joins already translated object modules; it does not translate source code.'),

            /* ---------- Levels of language (45-48) ---------- */

            Q('Computer Basics & Organisation', 'The only language directly understood by a computer without any translation is:', ['Machine language', 'Assembly language', 'C language', 'Pseudocode'], 0,
                'Machine language consists of binary instructions native to the processor.'),

            Q('Computer Basics & Organisation', 'A language that uses mnemonic codes such as ADD and MOV in place of binary opcodes is:', ['Assembly language', 'Machine language', 'A fourth generation language', 'A natural language'], 0,
                'Assembly language is a symbolic, one-to-one representation of machine instructions.'),

            Q('Computer Basics & Organisation', 'SQL is generally classified as a:', ['Fourth generation language', 'Machine language', 'Assembly language', 'Second generation language'], 0,
                'Fourth generation languages are non-procedural and state what is required rather than how to obtain it.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT a characteristic of machine language?', ['It is portable across different processor families', 'It is executed directly by the CPU', 'It is written using binary codes', 'It is machine dependent'], 0,
                'Machine code is tied to a specific instruction set and is therefore not portable.'),

            /* ---------- Operating systems (49-58) ---------- */

            Q('Computer Basics & Organisation', 'Which of the following is NOT a function of an operating system?', ['Translating source code into machine code', 'Process management', 'Memory management', 'File management'], 0,
                'Translation is performed by a compiler or interpreter, which is a separate system program.'),

            Q('Computer Basics & Organisation', 'An operating system in which similar jobs are collected together and executed one after another without user interaction is a:', ['Batch operating system', 'Real-time operating system', 'Interactive operating system', 'Distributed operating system'], 0,
                'Batch systems group jobs and run them in sequence without interactive input.'),

            Q('Computer Basics & Organisation', 'An operating system that gives each user a small slice of CPU time in rotation is called a:', ['Time-sharing operating system', 'Batch operating system', 'Real-time operating system', 'Single-user single-tasking system'], 0,
                'Time-sharing switches the CPU rapidly among users so that each appears to have a dedicated machine.'),

            Q('Computer Basics & Organisation', 'An operating system used where processing must be completed within strict time limits, such as in a flight control system, is a:', ['Real-time operating system', 'Batch operating system', 'Time-sharing operating system', 'Distributed operating system'], 0,
                'Real-time systems guarantee a response within specified deadlines.'),

            Q('Computer Basics & Organisation', 'Multiprogramming refers to:', ['Keeping several programs in main memory so that the CPU is never idle', 'Using several processors to execute one program', 'Writing a program in several languages', 'Storing several copies of a program on disk'], 0,
                'When one program waits for input or output, the CPU is switched to another resident program.'),

            Q('Computer Basics & Organisation', 'Multitasking refers to the ability of an operating system to:', ['Execute more than one task apparently at the same time for a single user', 'Connect several computers into one network', 'Store several files in one directory', 'Translate several languages into machine code'], 0,
                'The CPU is switched rapidly among tasks so that they appear to run concurrently.'),

            Q('Computer Basics & Organisation', 'Multiprocessing means:', ['Using two or more processors within a single computer system', 'Executing several programs on one processor by time slicing', 'Storing several programs on disk at once', 'Sharing one printer among many users'], 0,
                'Multiprocessing systems have multiple CPUs sharing memory and peripherals.'),

            Q('Computer Basics & Organisation', 'An operating system that manages a collection of independent computers and makes them appear to the user as a single system is called:', ['A distributed operating system', 'A batch operating system', 'A single-user operating system', 'An embedded operating system'], 0,
                'Distributed systems spread processing across networked machines transparently.'),

            Q('Computer Basics & Organisation', 'A program in execution is called a:', ['Process', 'Compiler', 'Directory', 'Flowchart'], 0,
                'A process consists of program code together with its current activity and allocated resources.'),

            Q('Computer Basics & Organisation', 'The technique of storing output intended for a slow device such as a printer on disk so that the CPU is not held up is called:', ['Spooling', 'Swapping', 'Thrashing', 'Compaction'], 0,
                'Spooling stands for simultaneous peripheral operations on-line.'),

            /* ---------- Kernel, shell, booting, drivers (59-63) ---------- */

            Q('Computer Basics & Organisation', 'The core part of an operating system, which remains in main memory while the computer is running, is called the:', ['Kernel', 'Shell', 'Compiler', 'Utility'], 0,
                'The kernel manages processes, memory and devices and is loaded at boot time.'),

            Q('Computer Basics & Organisation', 'The part of an operating system that acts as an interface between the user and the kernel by interpreting commands is the:', ['Shell', 'Kernel', 'Device driver', 'Linker'], 0,
                'The shell reads user commands and asks the kernel to carry them out.'),

            Q('Computer Basics & Organisation', 'The process of loading the operating system into main memory when the computer is switched on is called:', ['Booting', 'Compiling', 'Formatting', 'Debugging'], 0,
                'A small bootstrap program brings the operating system in from secondary storage.'),

            Q('Computer Basics & Organisation', 'The bootstrap loader is normally stored in:', ['ROM', 'RAM', 'Cache memory', 'A CPU register'], 0,
                'ROM is non-volatile, so the bootstrap code survives power-off.'),

            Q('Computer Basics & Organisation', 'A device driver is a program that:', ['Enables the operating system to communicate with a particular hardware device', 'Translates high-level code into machine code', 'Manages database transactions', 'Encrypts data sent over a network'], 0,
                'Drivers hide device-specific details behind a uniform interface.'),

            /* ---------- Deadlock, scheduling and memory management (64-67) ---------- */

            Q('Computer Basics & Organisation', 'A deadlock is a situation in which:', ['Two or more processes wait indefinitely for resources held by one another', 'A process finishes before its time slice ends', 'The CPU is idle because no process exists', 'A program terminates with a syntax error'], 0,
                'Circular waiting on non-shareable resources prevents any of the processes from proceeding.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT one of the four necessary conditions for deadlock?', ['Pre-emption of resources', 'Mutual exclusion', 'Hold and wait', 'Circular wait'], 0,
                'Deadlock requires that resources cannot be pre-empted; allowing pre-emption helps prevent it.'),

            Q('Computer Basics & Organisation', 'The CPU scheduling algorithm in which each process is given a fixed time slice in circular order is:', ['Round robin', 'First come first served', 'Shortest job first', 'Non-pre-emptive priority'], 0,
                'Round robin is designed for time-sharing and gives fair, bounded response time.'),

            Q('Computer Basics & Organisation', 'Virtual memory allows a computer to:', ['Execute programs larger than the available physical memory', 'Increase the clock speed of the processor', 'Store data permanently inside RAM', 'Do away with secondary storage completely'], 0,
                'Only the pages currently needed are kept in RAM; the remaining pages stay on disk.'),

            /* ---------- File systems (68-69) ---------- */

            Q('Computer Basics & Organisation', 'A named collection of related information stored on secondary storage is called a:', ['File', 'Register', 'Bus', 'Process'], 0,
                'The file is the logical unit of storage presented by the operating system.'),

            Q('Computer Basics & Organisation', 'The top-most directory in a hierarchical file system is called the:', ['Root directory', 'Home directory', 'Working directory', 'Hidden directory'], 0,
                'All other directories descend from the root in a tree-structured file system.'),

            /* ---------- Computer networks (70-74) ---------- */

            Q('Computer Basics & Organisation', 'A network that connects computers within a single building or campus is called a:', ['LAN', 'WAN', 'MAN', 'Internet'], 0,
                'A local area network covers a limited geographical area with high data rates.'),

            Q('Computer Basics & Organisation', 'In which network topology is every node connected to a single central device?', ['Star topology', 'Ring topology', 'Bus topology', 'Mesh topology'], 0,
                'In a star, each node has a dedicated link to the central hub or switch.'),

            Q('Computer Basics & Organisation', 'The protocol used to transfer web pages between a browser and a web server is:', ['HTTP', 'SMTP', 'FTP', 'SNMP'], 0,
                'HTTP is the hypertext transfer protocol of the World Wide Web.'),

            Q('Computer Basics & Organisation', 'The protocol normally used to send electronic mail from a client to a mail server is:', ['SMTP', 'HTTP', 'FTP', 'ARP'], 0,
                'SMTP is the simple mail transfer protocol used for outgoing mail.'),

            Q('Computer Basics & Organisation', 'An IPv4 address is:', ['32 bits long', '16 bits long', '64 bits long', '128 bits long'], 0,
                'IPv4 uses four octets, usually written in dotted-decimal notation.'),

            /* ---------- Computer security (75-79) ---------- */

            Q('Computer Basics & Organisation', 'A self-replicating malicious program that spreads across a network without attaching itself to a host file is called a:', ['Worm', 'Trojan horse', 'Cookie', 'Patch'], 0,
                'Unlike a virus, a worm needs no host program and propagates on its own.'),

            Q('Computer Basics & Organisation', 'A program that appears to be useful but conceals malicious code is called a:', ['Trojan horse', 'Worm', 'Firewall', 'Compiler'], 0,
                'A Trojan relies on the user being tricked into running it and does not replicate itself.'),

            Q('Computer Basics & Organisation', 'The primary function of a firewall is to:', ['Control the network traffic entering and leaving a network according to defined rules', 'Remove viruses already present on a hard disk', 'Increase the speed of an internet connection', 'Compress files before they are stored'], 0,
                'A firewall filters traffic to enforce an access control policy at the network boundary.'),

            Q('Computer Basics & Organisation', 'Converting plaintext into an unintelligible form so that only authorised parties can read it is called:', ['Encryption', 'Compression', 'Formatting', 'Defragmentation'], 0,
                'Decryption reverses the process using the appropriate key.'),

            Q('Computer Basics & Organisation', 'Verifying the identity of a user before granting access to a system is known as:', ['Authentication', 'Authorisation', 'Compression', 'Fragmentation'], 0,
                'Authentication establishes who the user is; authorisation then decides what that user may do.'),

            /* ---------- Database basics (80-84) ---------- */

            Q('Computer Basics & Organisation', 'DBMS stands for:', ['Database Management System', 'Data Backup Management Software', 'Digital Business Management System', 'Distributed Binary Memory Store'], 0,
                'A DBMS is software that stores, retrieves and manages data held in a database.'),

            Q('Computer Basics & Organisation', 'In a relational database, data is logically organised as:', ['Tables of rows and columns', 'A hierarchy of nodes only', 'A network of pointers only', 'Sequential punched cards'], 0,
                'The relational model represents data as relations, that is, as tables.'),

            Q('Computer Basics & Organisation', 'A primary key in a relational table is:', ['An attribute or set of attributes that uniquely identifies each row', 'Any column that may contain duplicate values', 'A column that always contains null values', 'The first column of every table by definition'], 0,
                'A primary key value must be unique and cannot be null.'),

            Q('Computer Basics & Organisation', 'An attribute in one table that refers to the primary key of another table is called a:', ['Foreign key', 'Candidate key', 'Super key', 'Composite attribute'], 0,
                'Foreign keys establish and enforce relationships between tables.'),

            Q('Computer Basics & Organisation', 'Which SQL statement is used to retrieve data from a table?', ['SELECT', 'INSERT', 'DELETE', 'CREATE'], 0,
                'SELECT is the data query statement; the others modify data or the schema.'),

            /* ---------- Data structures (85-90) ---------- */

            Q('Computer Basics & Organisation', 'A stack follows which order of operation?', ['LIFO', 'FIFO', 'Random order', 'Priority order'], 0,
                'The last element pushed onto a stack is the first one popped off.'),

            Q('Computer Basics & Organisation', 'A queue follows which order of operation?', ['FIFO', 'LIFO', 'Random order', 'Descending order'], 0,
                'Elements are inserted at the rear and removed from the front.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT a linear data structure?', ['Tree', 'Array', 'Stack', 'Queue'], 0,
                'A tree is a hierarchical structure; arrays, stacks and queues arrange elements in a single sequence.'),

            Q('Computer Basics & Organisation', 'A key advantage of a linked list over an array is that:', ['Insertion and deletion do not require the other elements to be shifted', 'Any element can be reached directly by its index', 'It always uses less memory for each element', 'It is always stored in contiguous memory'], 0,
                'Only pointer values need to be adjusted when a node is inserted or removed.'),

            Q('Computer Basics & Organisation', 'In a binary tree, each node can have at most how many children?', ['Two', 'One', 'Three', 'Any number'], 0,
                'A binary tree node has at most a left child and a right child.'),

            Q('Computer Basics & Organisation', 'A data structure consisting of a set of vertices connected by edges is called a:', ['Graph', 'Stack', 'Queue', 'Array'], 0,
                'Graphs model arbitrary relationships and may contain cycles.'),

            /* ---------- Algorithms and flowcharts (91-93) ---------- */

            Q('Computer Basics & Organisation', 'In a flowchart, the diamond shape represents:', ['A decision', 'A processing step', 'Input or output', 'The start or the end'], 0,
                'The diamond has one entry and more than one exit, chosen according to a condition.'),

            Q('Computer Basics & Organisation', 'In a flowchart, the parallelogram is used to represent:', ['Input or output', 'A decision', 'A processing step', 'A connector'], 0,
                'Reading data or displaying results is shown by a parallelogram.'),

            Q('Computer Basics & Organisation', 'The time complexity of binary search on a sorted array of n elements is:', ['O(log n)', 'O(n)', 'O(n log n)', 'O(n<sup>2</sup>)'], 0,
                'Each comparison halves the remaining search space.'),

            /* ---------- Programming concepts (94-97) ---------- */

            Q('Computer Basics & Organisation', 'A named memory location whose value may change during program execution is called a:', ['Variable', 'Constant', 'Keyword', 'Comment'], 0,
                'A constant, by contrast, keeps the same value throughout execution.'),

            Q('Computer Basics & Organisation', 'A construct that repeats a block of statements while a given condition remains true is called a:', ['Loop', 'Function', 'Constant', 'Comment'], 0,
                'Loops such as while and for provide iteration.'),

            Q('Computer Basics & Organisation', 'A named block of code that performs a specific task and can be invoked from several places in a program is a:', ['Function', 'Variable', 'Literal', 'Delimiter'], 0,
                'Functions promote reuse and reduce duplication of code.'),

            Q('Computer Basics & Organisation', 'A syntax error in a program is detected:', ['By the translator, before the program is executed', 'Only after the program produces a wrong answer', 'Only by the operating system at shutdown', 'By the hardware during the fetch phase'], 0,
                'Syntax errors violate the grammar of the language and are caught during translation.'),

            /* ---------- Units, hardware and ports (98-100) ---------- */

            Q('Computer Basics & Organisation', 'One kilobyte is conventionally taken as:', ['1024 bytes', '1000 bits', '100 bytes', '8 bytes'], 0,
                'Storage sizes traditionally use powers of two, so 1 KB = 2<sup>10</sup> bytes.'),

            Q('Computer Basics & Organisation', 'The main printed circuit board that holds the processor, memory and expansion slots is the:', ['Motherboard', 'Hard disk', 'Power supply unit', 'Monitor'], 0,
                'All the major components connect to or plug into the motherboard.'),

            Q('Computer Basics & Organisation', 'Which of the following is NOT an input device?', ['Plotter', 'Keyboard', 'Mouse', 'Scanner'], 0,
                'A plotter produces printed drawings and is therefore an output device.')
        ]
    });
})();
