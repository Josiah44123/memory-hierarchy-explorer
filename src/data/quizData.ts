export type QuestionType = 'multiple-choice' | 'true-false' | 'identification';

export interface Question {
  id: number;
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export const quizQuestions: Question[] = [
  {
    id: 1,
    type: 'multiple-choice',
    question: 'What is the fastest type of memory in the hierarchy?',
    options: ['Cache', 'Main Memory', 'Registers', 'Magnetic Disk'],
    correctAnswer: 'Registers',
    explanation: 'Registers are located directly inside the CPU and are the fastest memory available.'
  },
  {
    id: 2,
    type: 'multiple-choice',
    question: 'Which memory type has the largest capacity but is the slowest?',
    options: ['Main Memory', 'Magnetic Tape', 'Optical Disk', 'Cache'],
    correctAnswer: 'Magnetic Tape',
    explanation: 'Magnetic tape provides massive storage capacity at the lowest cost, but has very slow serial access.'
  },
  {
    id: 3,
    type: 'true-false',
    question: 'As you move down the memory hierarchy (from Registers to Tape), the cost per bit decreases.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'Slower, larger capacity memory is cheaper to manufacture per bit.'
  },
  {
    id: 4,
    type: 'true-false',
    question: 'As you move up the memory hierarchy (from Tape to Registers), access speed increases.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'Memory closer to the CPU is designed for speed to keep up with processing demands.'
  },
  {
    id: 5,
    type: 'true-false',
    question: 'Faster memory is generally smaller in capacity.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'Due to cost and physical constraints, the fastest memory types are kept small.'
  },
  {
    id: 6,
    type: 'multiple-choice',
    question: 'Where are registers located?',
    options: ['On the motherboard', 'Inside the CPU', 'In the RAM module', 'On the hard drive'],
    correctAnswer: 'Inside the CPU',
    explanation: 'Registers are built directly into the CPU core for immediate access.'
  },
  {
    id: 7,
    type: 'multiple-choice',
    question: 'What is the primary purpose of registers?',
    options: ['Long-term storage', 'Buffer between CPU and RAM', 'Small, fast memories used for particular purposes', 'Storing the operating system'],
    correctAnswer: 'Small, fast memories used for particular purposes',
    explanation: 'Registers hold data that the CPU is currently processing or needs immediate access to.'
  },
  {
    id: 8,
    type: 'multiple-choice',
    question: 'What type of memory acts as a buffer between the CPU and main memory?',
    options: ['ROM', 'Cache Memory', 'Virtual Memory', 'Registers'],
    correctAnswer: 'Cache Memory',
    explanation: 'Cache stores frequently accessed data from main memory to speed up CPU access.'
  },
  {
    id: 9,
    type: 'multiple-choice',
    question: 'Cache memory is often referred to as what type of addressable memory?',
    options: ['Content Addressable Memory', 'Location Addressable Memory', 'Sequential Addressable Memory', 'Direct Addressable Memory'],
    correctAnswer: 'Content Addressable Memory',
    explanation: 'Cache is accessed by its content (tags) rather than a specific physical address.'
  },
  {
    id: 10,
    type: 'multiple-choice',
    question: 'What are the two main components of Cache Memory?',
    options: ['SRAM and DRAM', 'Cache Data and Cache Tags', 'L1 and L2', 'Read and Write buffers'],
    correctAnswer: 'Cache Data and Cache Tags',
    explanation: 'Cache Data holds the actual information, while Cache Tags identify which memory block the data belongs to.'
  },
  {
    id: 11,
    type: 'multiple-choice',
    question: 'Which cache level is typically located directly on the processor?',
    options: ['L1 Cache', 'L2 Cache', 'L3 Cache', 'L4 Cache'],
    correctAnswer: 'L1 Cache',
    explanation: 'L1 cache is the smallest and fastest cache, built directly into the processor core.'
  },
  {
    id: 12,
    type: 'multiple-choice',
    question: 'What is the approximate access time of L1 cache?',
    options: ['~4ns', '15-20ns', '2-4ms', '100ns'],
    correctAnswer: '~4ns',
    explanation: 'L1 cache is extremely fast, typically taking around 4 nanoseconds to access.'
  },
  {
    id: 13,
    type: 'multiple-choice',
    question: 'Which cache level is typically located on the motherboard and has an access time of 15-20ns?',
    options: ['L1 Cache', 'L2 Cache', 'L3 Cache', 'Main Memory'],
    correctAnswer: 'L2 Cache',
    explanation: 'L2 cache is slightly slower and larger than L1, often located on the motherboard or a separate chip near the CPU.'
  },
  {
    id: 14,
    type: 'true-false',
    question: 'L3 cache is generally faster than L1 cache.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    explanation: 'L1 is the fastest cache. L3 is larger but slower than both L1 and L2.'
  },
  {
    id: 15,
    type: 'identification',
    question: 'What does RAM stand for?',
    correctAnswer: 'Random Access Memory',
    explanation: 'RAM allows data to be accessed in any order with roughly the same access time.'
  },
  {
    id: 16,
    type: 'true-false',
    question: 'Main Memory (RAM) is non-volatile.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    explanation: 'RAM is volatile, meaning it loses its contents when power is turned off.'
  },
  {
    id: 17,
    type: 'identification',
    question: 'What does SRAM stand for?',
    correctAnswer: 'Static RAM',
    explanation: 'SRAM uses flip-flops to store each bit and does not need to be periodically refreshed.'
  },
  {
    id: 18,
    type: 'identification',
    question: 'What does DRAM stand for?',
    correctAnswer: 'Dynamic RAM',
    explanation: 'DRAM stores each bit in a capacitor, which leaks charge and must be periodically refreshed.'
  },
  {
    id: 19,
    type: 'multiple-choice',
    question: 'Which type of RAM is faster and more expensive?',
    options: ['SRAM', 'DRAM', 'SDRAM', 'NVRAM'],
    correctAnswer: 'SRAM',
    explanation: 'SRAM is faster and more complex to build, making it more expensive. It is often used for cache.'
  },
  {
    id: 20,
    type: 'multiple-choice',
    question: 'Which type of RAM needs constant refreshing to retain data?',
    options: ['SRAM', 'DRAM', 'ROM', 'Flash'],
    correctAnswer: 'DRAM',
    explanation: 'The capacitors in DRAM leak charge over time and must be refreshed thousands of times per second.'
  },
  {
    id: 21,
    type: 'multiple-choice',
    question: 'Which type of RAM retains its value as long as power is supplied, without needing to be refreshed?',
    options: ['DRAM', 'SRAM', 'SDRAM', 'DDR SDRAM'],
    correctAnswer: 'SRAM',
    explanation: 'SRAM\'s flip-flop circuit design holds its state as long as power is applied.'
  },
  {
    id: 22,
    type: 'identification',
    question: 'What does SDRAM stand for?',
    correctAnswer: 'Synchronous Dynamic RAM',
    explanation: 'SDRAM is synchronized with the system bus clock, improving performance over asynchronous DRAM.'
  },
  {
    id: 23,
    type: 'identification',
    question: 'What does DDR SDRAM stand for?',
    correctAnswer: 'Double Data Rate SDRAM',
    explanation: 'DDR SDRAM transfers data on both the rising and falling edges of the clock signal, doubling the data rate.'
  },
  {
    id: 24,
    type: 'identification',
    question: 'What does ROM stand for?',
    correctAnswer: 'Read-Only Memory',
    explanation: 'ROM is memory that can be read from but generally not written to easily or quickly.'
  },
  {
    id: 25,
    type: 'true-false',
    question: 'ROM is non-volatile.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'ROM retains its contents even when power is removed.'
  },
  {
    id: 26,
    type: 'multiple-choice',
    question: 'What is ROM typically used for?',
    options: ['Temporary variables', 'Critical system info', 'User documents', 'Cache data'],
    correctAnswer: 'Critical system info',
    explanation: 'ROM stores firmware like the BIOS/UEFI, which is essential for booting the computer.'
  },
  {
    id: 27,
    type: 'identification',
    question: 'What does PROM stand for?',
    correctAnswer: 'Programmable ROM',
    explanation: 'PROM can be programmed once after manufacturing.'
  },
  {
    id: 28,
    type: 'multiple-choice',
    question: 'How is EPROM erased?',
    options: ['Electrically', 'Block erased', 'UV light', 'It cannot be erased'],
    correctAnswer: 'UV light',
    explanation: 'EPROM chips have a transparent window and are erased by exposure to strong ultraviolet light.'
  },
  {
    id: 29,
    type: 'identification',
    question: 'What does EPROM stand for?',
    correctAnswer: 'Erasable Programmable ROM',
    explanation: 'EPROM can be erased and reprogrammed multiple times.'
  },
  {
    id: 30,
    type: 'multiple-choice',
    question: 'How is EEPROM erased?',
    options: ['UV light', 'Electrically', 'Block erased', 'Magnetically'],
    correctAnswer: 'Electrically',
    explanation: 'EEPROM can be erased and reprogrammed electrically, without needing to remove it from the circuit.'
  },
  {
    id: 31,
    type: 'identification',
    question: 'What does EEPROM stand for?',
    correctAnswer: 'Electrically Erasable Programmable ROM',
    explanation: 'EEPROM allows individual bytes to be erased and rewritten electrically.'
  },
  {
    id: 32,
    type: 'multiple-choice',
    question: 'Which type of ROM is block erased?',
    options: ['PROM', 'EPROM', 'EEPROM', 'Flash memory'],
    correctAnswer: 'Flash memory',
    explanation: 'Flash memory is a type of EEPROM that is erased and written in large blocks, making it faster for bulk operations.'
  },
  {
    id: 33,
    type: 'true-false',
    question: 'Disk Memory is volatile.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    explanation: 'Disk memory retains data without power, making it non-volatile.'
  },
  {
    id: 34,
    type: 'multiple-choice',
    question: 'What is the typical seek time for Disk Memory?',
    options: ['~4ns', '15-20ns', '2-4ms', '1-2s'],
    correctAnswer: '2-4ms',
    explanation: 'Disk seek time is measured in milliseconds (ms), much slower than RAM or cache.'
  },
  {
    id: 35,
    type: 'multiple-choice',
    question: 'Hard disks and floppy disks are examples of what type of disk memory?',
    options: ['Optical Disks', 'Magnetic Disks', 'Solid State Disks', 'Flash Disks'],
    correctAnswer: 'Magnetic Disks',
    explanation: 'They use magnetic fields to store data on spinning platters.'
  },
  {
    id: 36,
    type: 'multiple-choice',
    question: 'CD-ROM, DVD, and BluRay are examples of what type of disk memory?',
    options: ['Magnetic Disks', 'Optical Disks', 'Flash Disks', 'Sequential Disks'],
    correctAnswer: 'Optical Disks',
    explanation: 'They use lasers to read and write data optically.'
  },
  {
    id: 37,
    type: 'true-false',
    question: 'CD-R/W is a type of magnetic disk.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    explanation: 'CD-R/W is an optical disk format.'
  },
  {
    id: 38,
    type: 'multiple-choice',
    question: 'What type of access does Magnetic Tape use?',
    options: ['Random access', 'Direct access', 'Slow serial access', 'Content access'],
    correctAnswer: 'Slow serial access',
    explanation: 'To read data at the end of a tape, you must physically wind past all preceding data.'
  },
  {
    id: 39,
    type: 'multiple-choice',
    question: 'Which of the following is a format of Magnetic Tape?',
    options: ['BluRay', 'DDR', 'LTO', 'SRAM'],
    correctAnswer: 'LTO',
    explanation: 'LTO (Linear Tape-Open) is a common, modern magnetic tape format used for backups.'
  },
  {
    id: 40,
    type: 'true-false',
    question: 'Magnetic tape is typically used for primary active storage.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    explanation: 'Due to its slow serial access, tape is used for archival and backup storage, not active use.'
  },
  {
    id: 41,
    type: 'multiple-choice',
    question: 'Which memory type is accessed by content rather than a specific address?',
    options: ['Main Memory', 'Cache', 'Disk', 'Tape'],
    correctAnswer: 'Cache',
    explanation: 'Cache uses Content Addressable Memory (CAM) to quickly find data based on its tag.'
  },
  {
    id: 42,
    type: 'multiple-choice',
    question: 'Which is cheaper per byte: SRAM or DRAM?',
    options: ['SRAM', 'DRAM'],
    correctAnswer: 'DRAM',
    explanation: 'DRAM uses a simpler single-transistor/capacitor design, making it much denser and cheaper than SRAM.'
  },
  {
    id: 43,
    type: 'multiple-choice',
    question: 'Which memory type is closest to the CPU execution units?',
    options: ['L1 Cache', 'Registers', 'Main Memory', 'L2 Cache'],
    correctAnswer: 'Registers',
    explanation: 'Registers are the absolute closest and fastest memory, feeding directly into the CPU\'s ALUs.'
  },
  {
    id: 44,
    type: 'true-false',
    question: 'Flash memory is a type of RAM.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    explanation: 'Flash memory is a type of non-volatile ROM/EEPROM, not volatile RAM.'
  },
  {
    id: 45,
    type: 'multiple-choice',
    question: 'What happens to data in volatile memory when power is lost?',
    options: ['It is retained', 'It is lost', 'It is compressed', 'It is moved to disk'],
    correctAnswer: 'It is lost',
    explanation: 'Volatile memory requires continuous power to maintain its state.'
  },
  {
    id: 46,
    type: 'multiple-choice',
    question: 'What happens to data in non-volatile memory when power is lost?',
    options: ['It is lost', 'It is retained', 'It is corrupted', 'It is refreshed'],
    correctAnswer: 'It is retained',
    explanation: 'Non-volatile memory (like ROM, Disk, Tape) keeps data safe even without power.'
  },
  {
    id: 47,
    type: 'multiple-choice',
    question: 'Which optical disk format typically has the highest capacity?',
    options: ['CD-ROM', 'DVD', 'BluRay', 'CD-R'],
    correctAnswer: 'BluRay',
    explanation: 'BluRay uses a blue-violet laser with a shorter wavelength, allowing for much higher data density.'
  },
  {
    id: 48,
    type: 'multiple-choice',
    question: 'What is the typical access time range for L2 cache?',
    options: ['~4ns', '15-20ns', '2-4ms', '100-200ns'],
    correctAnswer: '15-20ns',
    explanation: 'L2 cache is slightly slower than L1 (~4ns) but much faster than main memory.'
  },
  {
    id: 49,
    type: 'true-false',
    question: 'Registers have a larger capacity than Main Memory.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    explanation: 'Registers have the smallest capacity in the hierarchy, often just a few kilobytes total.'
  },
  {
    id: 50,
    type: 'multiple-choice',
    question: 'Which memory type provides the best balance of speed and capacity for actively running programs?',
    options: ['Registers', 'Main Memory (RAM)', 'Magnetic Tape', 'ROM'],
    correctAnswer: 'Main Memory (RAM)',
    explanation: 'RAM is fast enough to keep the CPU fed (with the help of cache) and large enough to hold entire programs.'
  }
];
