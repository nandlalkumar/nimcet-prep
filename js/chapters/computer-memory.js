/* ===========================================================
   NIMCET Prep 2027 — Chapter test: Memory & I/O Devices
   100 original pattern-based questions covering every topic
   the official syllabus lists for this unit.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const Q = (topic, q, a, c, why) => ({ section: 'computer', topic, q, a, c, why });

    App.registerChapterTest({
        section: 'computer',
        unit: 'memory',
        durationMin: 75,
        blurb: 'The memory hierarchy, primary and secondary storage, and the input/output classification across 100 questions — near-guaranteed marks, almost entirely definitional.',
        questions: [

            /* ---------- Memory hierarchy (1–8) ---------- */
            Q('Memory & I/O Devices', 'The fastest memory in a computer system is:', ['Registers', 'Cache memory', 'Main memory', 'Magnetic disk'], 0,
                'Registers sit inside the CPU itself and are the fastest storage elements in the hierarchy.'),

            Q('Memory & I/O Devices', 'The correct order of memory from fastest to slowest is:', ['Register &rarr; Cache &rarr; Main memory &rarr; Secondary storage', 'Cache &rarr; Register &rarr; Main memory &rarr; Secondary storage', 'Main memory &rarr; Register &rarr; Cache &rarr; Secondary storage', 'Register &rarr; Main memory &rarr; Cache &rarr; Secondary storage'], 0,
                'Speed decreases as one moves away from the CPU: registers, then cache, then RAM, then disk/tape.'),

            Q('Memory & I/O Devices', 'As one moves down the memory hierarchy (away from the CPU), the cost per bit:', ['Decreases', 'Increases', 'Remains exactly the same', 'Becomes zero'], 0,
                'Cheaper technologies are used further from the CPU, so cost per bit falls while access time rises.'),

            Q('Memory & I/O Devices', 'As one moves down the memory hierarchy, the storage capacity generally:', ['Increases', 'Decreases', 'Remains constant', 'First increases and then decreases'], 0,
                'Slower, cheaper levels are made much larger; a disk holds far more than cache or registers.'),

            Q('Memory & I/O Devices', 'Which of the following has the largest access time?', ['Magnetic tape', 'Magnetic disk', 'Main memory', 'Cache memory'], 0,
                'Magnetic tape is a sequential-access medium, so reaching a given record can take a very long time.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT a primary memory?', ['Hard disk', 'RAM', 'ROM', 'Cache memory'], 0,
                'A hard disk is secondary (auxiliary) storage; RAM, ROM and cache are internal primary memories.'),

            Q('Memory & I/O Devices', 'The main objective of organising memory as a hierarchy is:', ['To obtain an average speed close to the fastest memory at an average cost close to the cheapest memory', 'To increase the clock speed of the processor', 'To completely remove the need for secondary storage', 'To make every level of memory equally fast'], 0,
                'The hierarchy is an economic compromise between speed, cost per bit and capacity.'),

            Q('Memory & I/O Devices', 'Which storage is physically located inside the CPU?', ['Registers', 'Main memory', 'Hard disk', 'Optical disk'], 0,
                'Registers are part of the CPU chip itself, which is why they are the fastest storage available.'),

            /* ---------- RAM and ROM basics (9–16) ---------- */
            Q('Memory & I/O Devices', 'Which memory retains its contents without power?', ['ROM', 'RAM', 'Cache', 'Register'], 0,
                'ROM is non-volatile; the other three lose their contents.'),

            Q('Memory & I/O Devices', 'RAM is called volatile memory because:', ['It loses its contents when the power supply is switched off', 'It can only be read and never written', 'It is stored on the surface of the hard disk', 'It can be written only once by the manufacturer'], 0,
                'Volatility means the stored data disappears when power is removed.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT a read-only memory?', ['RAM', 'PROM', 'EPROM', 'CD-ROM'], 0,
                'RAM is a read/write memory; the other three are read-only during normal operation.'),

            Q('Memory & I/O Devices', 'The primary memory of a computer normally consists of:', ['RAM and ROM', 'Hard disk and RAM', 'ROM and magnetic tape', 'Cache and hard disk'], 0,
                'Primary (main) memory is made up of the read/write RAM and the non-volatile ROM.'),

            Q('Memory & I/O Devices', 'The start-up program (BIOS) of a computer is normally stored in:', ['ROM', 'RAM', 'The swap area of the hard disk', 'Cache memory'], 0,
                'The bootstrap code must survive power-off, so it is placed in non-volatile ROM.'),

            Q('Memory & I/O Devices', 'A program that is currently being executed by the CPU is held in:', ['RAM', 'Hard disk', 'Magnetic tape', 'CD-ROM'], 0,
                'Instructions and data must be in main memory before the CPU can fetch and execute them.'),

            Q('Memory & I/O Devices', 'Which statement about ROM is TRUE?', ['Its contents are fixed when it is programmed and are only read during normal operation', 'Its contents are lost when the computer is switched off', 'It is faster than the CPU registers', 'It is used as the main working memory for running user programs'], 0,
                'ROM is non-volatile and, in normal operation, only read from.'),

            /* ---------- RAM types (17–23) ---------- */
            Q('Memory & I/O Devices', 'Which memory requires periodic refreshing of its contents?', ['DRAM', 'SRAM', 'ROM', 'EPROM'], 0,
                'DRAM stores bits as charge on tiny capacitors that leak, so it must be refreshed regularly.'),

            Q('Memory & I/O Devices', 'Which type of RAM is built using flip-flops?', ['SRAM', 'DRAM', 'EPROM', 'Flash memory'], 0,
                'Static RAM uses a flip-flop per cell, which holds the bit as long as power is supplied.'),

            Q('Memory & I/O Devices', 'In DRAM, each bit of information is stored in:', ['A capacitor', 'A flip-flop', 'A magnetic domain', 'A fuse link'], 0,
                'A DRAM cell is essentially one transistor and one capacitor, whose charge represents the bit.'),

            Q('Memory & I/O Devices', 'Which of the following is faster but costlier per bit?', ['SRAM', 'DRAM', 'SDRAM', 'DDR SDRAM'], 0,
                'SRAM needs several transistors per cell, making it fast but expensive; the other options are all DRAM variants.'),

            Q('Memory & I/O Devices', 'Cache memory is generally implemented using:', ['SRAM', 'DRAM', 'ROM', 'Magnetic storage'], 0,
                'Cache must be very fast and needs no refreshing, so static RAM is used.'),

            Q('Memory & I/O Devices', 'SDRAM stands for:', ['Synchronous Dynamic Random Access Memory', 'Static Dynamic Random Access Memory', 'Sequential Dynamic Random Access Memory', 'Secondary Direct Random Access Memory'], 0,
                'SDRAM synchronises its operation with the system clock instead of running asynchronously.'),

            Q('Memory & I/O Devices', 'Compared with ordinary (single data rate) SDRAM, DDR SDRAM transfers data:', ['On both the rising and the falling edges of the clock', 'Only on the rising edge of the clock', 'Only while the refresh cycle is going on', 'Without using any clock signal at all'], 0,
                'Double Data Rate memory transfers data twice per clock cycle, doubling the bandwidth at the same clock rate.'),

            /* ---------- ROM types (24–30) ---------- */
            Q('Memory & I/O Devices', 'Which memory can be programmed by the user but only once?', ['PROM', 'EPROM', 'EEPROM', 'Mask ROM'], 0,
                'A PROM is supplied blank and is programmed once by blowing internal fuse links, which is irreversible.'),

            Q('Memory & I/O Devices', 'An EPROM is erased by exposing it to:', ['Ultraviolet light', 'An electrical erase signal', 'A strong magnetic field', 'Ordinary sunlight for a few seconds'], 0,
                'EPROM chips have a quartz window through which UV light removes the trapped charge.'),

            Q('Memory & I/O Devices', 'Which read-only memory can be erased and reprogrammed electrically, byte by byte?', ['EEPROM', 'EPROM', 'PROM', 'Mask ROM'], 0,
                'EEPROM allows selective electrical erasure without removing the chip from the circuit.'),

            Q('Memory & I/O Devices', 'Flash memory is essentially a form of:', ['EEPROM', 'SRAM', 'DRAM', 'PROM'], 0,
                'Flash is electrically erasable ROM that is erased in blocks rather than one byte at a time.'),

            Q('Memory & I/O Devices', 'The contents of which memory are written by the manufacturer and can never be altered afterwards?', ['Mask ROM', 'PROM', 'EPROM', 'EEPROM'], 0,
                'Mask ROM is programmed during fabrication using a photographic mask, so its contents are permanent.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT a type of ROM?', ['SDRAM', 'PROM', 'EPROM', 'EEPROM'], 0,
                'SDRAM is a variety of dynamic read/write RAM, not a read-only memory.'),

            Q('Memory & I/O Devices', 'EEPROM stands for:', ['Electrically Erasable Programmable Read Only Memory', 'Externally Erasable Programmable Read Only Memory', 'Electronically Encoded Programmable Read Only Memory', 'Easily Erasable Permanent Read Only Memory'], 0,
                'The two E\'s denote electrical erasure, which distinguishes it from the UV-erased EPROM.'),

            /* ---------- Cache memory (31–38) ---------- */
            Q('Memory & I/O Devices', 'Cache memory is placed between:', ['The CPU and the main memory', 'The main memory and the hard disk', 'The hard disk and the input devices', 'The keyboard and the monitor'], 0,
                'Cache bridges the large speed gap between a fast processor and comparatively slow main memory.'),

            Q('Memory & I/O Devices', 'When the word requested by the CPU is found in the cache, the event is called:', ['Cache hit', 'Cache miss', 'Page fault', 'Thrashing'], 0,
                'A hit means the reference is satisfied by the cache; otherwise it is a miss.'),

            Q('Memory & I/O Devices', 'Cache memory works because programs obey the principle of:', ['Locality of reference', 'Virtual addressing', 'Direct memory access', 'Interrupt priority'], 0,
                'Programs tend to reuse the same instructions and data and to access neighbouring addresses.'),

            Q('Memory & I/O Devices', 'Which level of cache is normally the smallest and the fastest?', ['L1', 'L2', 'L3', 'Main memory'], 0,
                'L1 is closest to the processor core, so it is made small to keep it extremely fast.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT a cache mapping technique?', ['Round-robin mapping', 'Direct mapping', 'Associative mapping', 'Set-associative mapping'], 0,
                'The three standard mapping schemes are direct, fully associative and set-associative; round-robin is a scheduling term.'),

            Q('Memory & I/O Devices', 'The hit ratio of a cache is defined as:', ['Number of hits divided by the total number of memory references', 'Number of misses divided by the number of hits', 'Total references divided by the number of hits', 'Number of hits divided by the number of misses'], 0,
                'Hit ratio = hits / (hits + misses), which is the fraction of references served by the cache.'),

            Q('Memory & I/O Devices', 'The tendency to access memory locations near a recently accessed location is known as:', ['Spatial locality', 'Temporal locality', 'Cache coherence', 'Address translation'], 0,
                'Spatial locality refers to nearby addresses; temporal locality refers to reusing the same address soon.'),

            Q('Memory & I/O Devices', 'Compared with main memory, cache memory is:', ['Faster, smaller in size and costlier per bit', 'Slower, larger in size and cheaper per bit', 'Slower but non-volatile', 'Equal in speed but larger in capacity'], 0,
                'Cache trades capacity for speed, and its higher speed makes it more expensive per bit.'),

            /* ---------- Registers (39–45) ---------- */
            Q('Memory & I/O Devices', 'Which register holds the address of the next instruction to be executed?', ['Program counter', 'Instruction register', 'Accumulator', 'Memory buffer register'], 0,
                'The program counter is incremented after each fetch so that execution proceeds in sequence.'),

            Q('Memory & I/O Devices', 'The instruction currently being decoded and executed is held in the:', ['Instruction register', 'Program counter', 'Memory address register', 'Accumulator'], 0,
                'After a fetch, the opcode is placed in the instruction register for decoding.'),

            Q('Memory & I/O Devices', 'Which register holds the address of the memory location that is to be accessed?', ['Memory address register', 'Memory buffer register', 'Instruction register', 'Accumulator'], 0,
                'The MAR drives the address bus during a read or write operation.'),

            Q('Memory & I/O Devices', 'Data that has just been read from, or is about to be written to, memory is held temporarily in the:', ['Memory buffer register', 'Memory address register', 'Program counter', 'Instruction register'], 0,
                'The MBR (also called MDR) is the interface between the CPU and the data bus.'),

            Q('Memory & I/O Devices', 'The register that stores the intermediate results of arithmetic and logical operations is the:', ['Accumulator', 'Program counter', 'Memory address register', 'Instruction register'], 0,
                'One operand and the result of ALU operations typically reside in the accumulator.'),

            Q('Memory & I/O Devices', 'The register whose individual bits record conditions such as carry, zero and sign is called the:', ['Flag register', 'Program counter', 'Instruction register', 'Memory address register'], 0,
                'The flag (status) register records the outcome of the last ALU operation for use by conditional branches.'),

            Q('Memory & I/O Devices', 'All of the following are CPU registers EXCEPT:', ['Arithmetic logic unit', 'Accumulator', 'Program counter', 'Instruction register'], 0,
                'The ALU is a functional unit that performs computation; it is not a storage register.'),

            /* ---------- Virtual memory (46–50) ---------- */
            Q('Memory & I/O Devices', 'Virtual memory makes it possible to:', ['Execute programs that are larger than the available physical main memory', 'Increase the clock frequency of the processor', 'Let I/O devices write directly into CPU registers', 'Store data permanently without any disk'], 0,
                'Only the required portions are kept in RAM; the rest stay on disk until needed.'),

            Q('Memory & I/O Devices', 'In a paging system, the fixed-size blocks into which physical memory is divided are called:', ['Frames', 'Segments', 'Sectors', 'Clusters'], 0,
                'Logical memory is divided into pages and physical memory into equal-sized frames.'),

            Q('Memory & I/O Devices', 'Moving an entire process out of main memory to secondary storage and later bringing it back is called:', ['Swapping', 'Spooling', 'Buffering', 'Polling'], 0,
                'Swapping frees main memory by temporarily transferring a process to the backing store.'),

            Q('Memory & I/O Devices', 'A situation in which the system spends most of its time transferring pages instead of doing useful work is called:', ['Thrashing', 'Fragmentation', 'Deadlock', 'Starvation'], 0,
                'Thrashing occurs when the degree of multiprogramming is too high for the available frames.'),

            Q('Memory & I/O Devices', 'Virtual memory is normally implemented by using:', ['A part of the hard disk as an extension of the main memory', 'Cache memory as an extension of the registers', 'ROM as an extension of RAM', 'Registers as an extension of the cache'], 0,
                'A dedicated swap area or page file on secondary storage backs up the main memory.'),

            /* ---------- Hard disk and secondary storage (51–60) ---------- */
            Q('Memory & I/O Devices', 'The concentric circles on the surface of a magnetic disk are called:', ['Tracks', 'Sectors', 'Cylinders', 'Platters'], 0,
                'Each recording surface is divided into a number of concentric tracks.'),

            Q('Memory & I/O Devices', 'A track on a magnetic disk is divided into:', ['Sectors', 'Cylinders', 'Platters', 'Frames'], 0,
                'Sectors are the pie-shaped divisions of a track and form the basic unit of transfer.'),

            Q('Memory & I/O Devices', 'The set of tracks of the same radius on all the surfaces of a disk pack is called a:', ['Cylinder', 'Sector', 'Cluster', 'Platter'], 0,
                'All heads move together, so tracks at the same radius can be read without further head movement.'),

            Q('Memory & I/O Devices', 'The time taken by the read/write head to move to the required track is called:', ['Seek time', 'Rotational latency', 'Transfer time', 'Response time'], 0,
                'Seek time measures the radial movement of the access arm.'),

            Q('Memory & I/O Devices', 'The time spent waiting for the required sector to rotate under the read/write head is called:', ['Rotational latency', 'Seek time', 'Transfer time', 'Turnaround time'], 0,
                'Latency depends on the rotational speed of the disk.'),

            Q('Memory & I/O Devices', 'Disk access time is the sum of:', ['Seek time, rotational latency and data transfer time', 'Seek time and refresh time only', 'Rotational latency and refresh time only', 'Transfer time and compilation time'], 0,
                'These three components together give the total time to complete a disk access.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT a direct (random) access storage device?', ['Magnetic tape', 'Hard disk', 'CD-ROM', 'Solid state drive'], 0,
                'Magnetic tape allows only sequential access; the records must be read one after another.'),

            Q('Memory & I/O Devices', 'Which of the following storage devices has NO moving parts?', ['Solid state drive', 'Hard disk drive', 'Floppy disk drive', 'DVD drive'], 0,
                'An SSD stores data in flash chips, so there is no rotating platter or moving head.'),

            Q('Memory & I/O Devices', 'Secondary storage, compared with main memory, is:', ['Non-volatile and cheaper per bit', 'Volatile and faster than cache', 'Volatile and costlier than registers', 'Non-volatile but faster than RAM'], 0,
                'Auxiliary storage keeps data without power and costs far less per bit, but is much slower.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT a term associated with the physical organisation of a hard disk?', ['Refresh cycle', 'Track', 'Sector', 'Cylinder'], 0,
                'Refresh cycle belongs to DRAM; tracks, sectors and cylinders describe disk geometry.'),

            /* ---------- Optical storage (61–65) ---------- */
            Q('Memory & I/O Devices', 'Data stored on a compact disc is read using:', ['A laser beam', 'A magnetic read/write head', 'An electron gun', 'A mechanical stylus'], 0,
                'A focused laser is reflected from the disc surface and the variation in reflection is detected.'),

            Q('Memory & I/O Devices', 'Which storage medium records data in the form of pits and lands?', ['Compact disc', 'Hard disk', 'Magnetic tape', 'Floppy disk'], 0,
                'On optical discs, the transitions between pits and lands represent the recorded bits.'),

            Q('Memory & I/O Devices', 'Among the following, which optical medium has the highest storage capacity?', ['Blu-ray disc', 'DVD', 'CD', 'Floppy disk'], 0,
                'Blu-ray uses a shorter-wavelength laser and therefore packs data far more densely than DVD or CD.'),

            Q('Memory & I/O Devices', 'The difference between a CD-R and a CD-RW is that:', ['A CD-R can be written only once whereas a CD-RW can be erased and rewritten many times', 'A CD-R can be rewritten whereas a CD-RW cannot', 'Both can be rewritten any number of times', 'Neither can be written by the user'], 0,
                'The "R" stands for recordable (write once) and "RW" for rewritable.'),

            Q('Memory & I/O Devices', 'Blu-ray discs are so named because they are read using:', ['A blue-violet laser of shorter wavelength', 'A blue coloured protective coating', 'Blue phosphor deposited on the tracks', 'Blue magnetic ink'], 0,
                'The shorter wavelength allows a smaller spot size and hence a much higher recording density.'),

            /* ---------- Flash and solid-state storage (66–68) ---------- */
            Q('Memory & I/O Devices', 'A USB pen drive stores data using:', ['Flash memory', 'Magnetic disks', 'Optical discs', 'Magnetic tape'], 0,
                'Pen drives are simply flash memory chips packaged with a USB interface controller.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT a flash-based storage device?', ['Floppy disk', 'SD memory card', 'USB pen drive', 'Solid state drive'], 0,
                'A floppy disk is a flexible magnetic medium, not a semiconductor device.'),

            Q('Memory & I/O Devices', 'Flash memory is:', ['Non-volatile and electrically erasable', 'Volatile and in need of constant refreshing', 'Read only and impossible to erase', 'Erasable only by ultraviolet light'], 0,
                'Flash retains data without power and is erased electrically, in blocks.'),

            /* ---------- Input devices (69–80) ---------- */
            Q('Memory & I/O Devices', 'Which of the following is an input device?', ['Scanner', 'Plotter', 'Speaker', 'Projector'], 0,
                'A scanner feeds data into the computer; the other three present output.'),

            Q('Memory & I/O Devices', 'MICR is commonly used in:', ['Banks, for processing cheques', 'Railway reservation printing', 'Barcode billing at retail counters', 'Marking attendance with a pencil'], 0,
                'Magnetic ink character recognition reads the coded line printed at the bottom of a cheque.'),

            Q('Memory & I/O Devices', 'MICR stands for:', ['Magnetic Ink Character Recognition', 'Magnetic Image Character Reader', 'Micro Ink Character Recorder', 'Magnetic Ink Code Reader'], 0,
                'The characters are printed with ink containing magnetisable particles.'),

            Q('Memory & I/O Devices', 'An OMR device is most suitable for:', ['Evaluating objective-type answer sheets filled in with a pencil', 'Reading long handwritten essays', 'Reading magnetic ink characters on cheques', 'Printing barcodes on price tags'], 0,
                'Optical mark reading senses the presence or absence of a mark at predetermined positions.'),

            Q('Memory & I/O Devices', 'Which device converts printed text on paper into editable text inside the computer?', ['OCR', 'OMR', 'MICR', 'Barcode reader'], 0,
                'Optical character recognition identifies the shapes of characters and produces machine-readable text.'),

            Q('Memory & I/O Devices', 'A light pen is:', ['An input device used to point directly at a display screen', 'An output device that draws on film', 'A secondary storage device', 'A kind of non-impact printer'], 0,
                'It detects light from the screen and allows the user to select or draw directly on the display.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT an input device?', ['Plotter', 'Joystick', 'Trackball', 'Microphone'], 0,
                'A plotter produces drawings on paper and is therefore an output device.'),

            Q('Memory & I/O Devices', 'A barcode reader works by sensing:', ['Patterns of light and dark bars', 'Magnetic ink characters', 'Pencil marks on a response sheet', 'Punched holes in a card'], 0,
                'Reflected light from the alternating bars and spaces is converted into a digital code.'),

            Q('Memory & I/O Devices', 'Which input device is most suitable for playing computer games?', ['Joystick', 'Plotter', 'Scanner', 'MICR reader'], 0,
                'A joystick converts stick movement into directional input, ideal for games and simulators.'),

            Q('Memory & I/O Devices', 'A keyboard is classified as:', ['An input device', 'An output device', 'A storage device', 'A processing device'], 0,
                'The keyboard only sends data into the computer, so it is purely an input device.'),

            Q('Memory & I/O Devices', 'Which device is used to enter sound into a computer?', ['Microphone', 'Speaker', 'Plotter', 'Projector'], 0,
                'A microphone converts sound waves into electrical signals that are then digitised.'),

            Q('Memory & I/O Devices', 'A fingerprint reader is an example of:', ['A biometric input device', 'An output device', 'A secondary storage device', 'A primary memory device'], 0,
                'Biometric scanners capture physical characteristics and feed them to the computer as input.'),

            /* ---------- Output devices (81–92) ---------- */
            Q('Memory & I/O Devices', 'Which of the following is an output device?', ['Speaker', 'Scanner', 'Joystick', 'Light pen'], 0,
                'A speaker reproduces sound produced by the computer; the rest supply input.'),

            Q('Memory & I/O Devices', 'Which of the following is an impact printer?', ['Dot matrix printer', 'Laser printer', 'Inkjet printer', 'Thermal printer'], 0,
                'A dot matrix printer forms characters by striking pins against an inked ribbon and the paper.'),

            Q('Memory & I/O Devices', 'Which of the following is a non-impact printer?', ['Laser printer', 'Dot matrix printer', 'Drum printer', 'Daisy wheel printer'], 0,
                'A laser printer never strikes the paper; the other three are all impact printers.'),

            Q('Memory & I/O Devices', 'The printing speed of a page printer is measured in:', ['Pages per minute', 'Dots per inch', 'Bits per second', 'Hertz'], 0,
                'PPM measures throughput; DPI measures print quality.'),

            Q('Memory & I/O Devices', 'The sharpness or quality of printed output is expressed in:', ['DPI', 'PPM', 'Hertz', 'Bytes per second'], 0,
                'Dots per inch indicates how finely the printer can place dots on the paper.'),

            Q('Memory & I/O Devices', 'Which output device is best suited for producing large engineering drawings?', ['Plotter', 'Dot matrix printer', 'Laser printer', 'Monitor'], 0,
                'A plotter draws continuous lines with a pen or equivalent mechanism on large sheets.'),

            Q('Memory & I/O Devices', 'The printing speed of a character printer such as a dot matrix printer is measured in:', ['Characters per second (CPS)', 'Lines per minute (LPM)', 'Pages per minute (PPM)', 'Dots per inch (DPI)'], 0,
                'Character printers are rated in CPS, line printers in LPM and page printers in PPM.'),

            Q('Memory & I/O Devices', 'The smallest addressable picture element of a display screen is called a:', ['Pixel', 'Byte', 'Cell', 'Frame'], 0,
                'A pixel is one point of the picture; the screen image is a rectangular grid of pixels.'),

            Q('Memory & I/O Devices', 'The resolution of a monitor is expressed as:', ['The number of pixels horizontally &times; the number of pixels vertically', 'The number of colours multiplied by the brightness', 'The refresh rate multiplied by the dot pitch', 'The diagonal size of the screen in inches'], 0,
                'For example 1024 &times; 768 means 1024 pixels in each row and 768 rows.'),

            Q('Memory & I/O Devices', 'The refresh rate of a monitor is measured in:', ['Hertz', 'DPI', 'PPM', 'Bits per second'], 0,
                'Refresh rate is the number of times the screen image is redrawn per second.'),

            Q('Memory & I/O Devices', 'Which of the following is NOT an output device?', ['OMR reader', 'Monitor', 'Speaker', 'Projector'], 0,
                'An optical mark reader supplies data to the computer, so it is an input device.'),

            Q('Memory & I/O Devices', 'A laser printer works on the principle of:', ['Electrostatic photocopying (xerography)', 'Striking pins against an inked ribbon', 'Spraying tiny droplets of liquid ink', 'Burning dots on heat-sensitive paper'], 0,
                'A laser writes a charge image on a drum, which attracts toner that is then fused onto the paper.'),

            /* ---------- Devices that are both input and output (93–95) ---------- */
            Q('Memory & I/O Devices', 'Which of the following acts as both an input and an output device?', ['Touch screen', 'Scanner', 'Plotter', 'Light pen'], 0,
                'A touch screen displays output and simultaneously accepts input through touch.'),

            Q('Memory & I/O Devices', 'A modem is:', ['Both an input and an output device', 'Only an input device', 'Only an output device', 'A secondary storage device'], 0,
                'A modem both modulates outgoing data and demodulates incoming data, so it works in both directions.'),

            Q('Memory & I/O Devices', 'Which of the following is both an input and an output device?', ['Network interface card', 'Barcode reader', 'Laser printer', 'OMR reader'], 0,
                'A NIC sends data out to the network and receives data from it.'),

            /* ---------- I/O techniques (96–100) ---------- */
            Q('Memory & I/O Devices', 'DMA stands for:', ['Direct Memory Access', 'Dynamic Memory Allocation', 'Direct Multiple Access', 'Data Memory Addressing'], 0,
                'DMA lets a peripheral exchange data with memory directly over the system bus.'),

            Q('Memory & I/O Devices', 'The main advantage of DMA is that:', ['Data is transferred between an I/O device and memory without continuous CPU intervention', 'The clock speed of the CPU is increased', 'Main memory is no longer required', 'Analog signals are converted into digital form'], 0,
                'The CPU only sets up the transfer and is interrupted at the end, so it is free to do other work.'),

            Q('Memory & I/O Devices', 'Holding print jobs in a queue on disk and feeding them to the printer one after another is called:', ['Spooling', 'Swapping', 'Polling', 'Paging'], 0,
                'Spooling (simultaneous peripheral operation on-line) lets a slow device serve many jobs without keeping processes waiting.'),

            Q('Memory & I/O Devices', 'A signal sent by an I/O device that causes the CPU to suspend the current program and attend to the device is called:', ['An interrupt', 'Polling', 'Spooling', 'Buffering'], 0,
                'On an interrupt the CPU saves its state and transfers control to the corresponding service routine.'),

            Q('Memory & I/O Devices', 'Which port transmits data one bit at a time over a single line?', ['Serial port', 'Parallel port', 'Expansion slot', 'Memory bus'], 0,
                'A parallel port sends several bits simultaneously, whereas a serial port sends them one after another.'),

            Q('Memory & I/O Devices', 'USB, the standard interface used to connect most modern peripherals, stands for:', ['Universal Serial Bus', 'Universal System Board', 'Unified Storage Buffer', 'User Selectable Bus'], 0,
                'USB is a plug-and-play serial interface that also supplies power to many devices.')
        ]
    });
})();
