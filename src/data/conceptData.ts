import { Cpu, Zap, Layers, Disc, HardDrive, Database } from 'lucide-react';

export const concepts = [
  {
    id: 'registers',
    title: 'Registers',
    icon: Cpu,
    color: 'text-pink-400',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/30',
    content: 'Small, extremely fast memories located directly inside the CPU. They are used for particular purposes during instruction execution, such as holding operands, addresses, or intermediate results.'
  },
  {
    id: 'cache',
    title: 'Cache Memory',
    icon: Zap,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    content: 'A high-speed buffer between the CPU and main memory. It is accessed by content (Content Addressable Memory or CAM). It consists of Cache Data (the actual information) and Cache Tags (identifiers).',
    subItems: [
      { title: 'L1 Cache', desc: 'Located on the processor, fastest cache (~4ns access time).' },
      { title: 'L2 Cache', desc: 'Usually on the motherboard or near the CPU (15-20ns access time).' },
      { title: 'L3 Cache', desc: 'Larger but slower cache shared among multiple CPU cores.' }
    ]
  },
  {
    id: 'main-memory',
    title: 'Main Memory (RAM)',
    icon: Layers,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    content: 'The next fastest memory layer. It is volatile (loses data when power is off) and read/write capable.',
    subItems: [
      { title: 'SRAM (Static RAM)', desc: 'Faster, more expensive. Retains value as long as power is supplied without needing refresh. Often used for cache.' },
      { title: 'DRAM (Dynamic RAM)', desc: 'Slower, cheaper. Needs constant refreshing to retain data. Used for main system memory.' },
      { title: 'SDRAM', desc: 'Synchronous DRAM, synchronized with the system bus.' },
      { title: 'DDR SDRAM', desc: 'Double Data Rate SDRAM, transfers data on both clock edges.' }
    ]
  },
  {
    id: 'rom',
    title: 'ROM (Read-Only Memory)',
    icon: Database,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/30',
    content: 'Non-volatile memory used for critical system information (like firmware/BIOS).',
    subItems: [
      { title: 'PROM', desc: 'Programmable ROM. Can be written to once.' },
      { title: 'EPROM', desc: 'Erasable Programmable ROM. Erased using UV light.' },
      { title: 'EEPROM', desc: 'Electrically Erasable Programmable ROM. Erased electrically.' },
      { title: 'Flash Memory', desc: 'A type of EEPROM that is erased and written in blocks.' }
    ]
  },
  {
    id: 'disk',
    title: 'Disk Memory',
    icon: HardDrive,
    color: 'text-teal-400',
    bgColor: 'bg-teal-500/10',
    borderColor: 'border-teal-500/30',
    content: 'Non-volatile, high-capacity storage with typical seek times of 2-4ms.',
    subItems: [
      { title: 'Magnetic Disks', desc: 'Includes Hard disks and Floppy disks.' },
      { title: 'Optical Disks', desc: 'Includes CD-ROM, CD-R, CD-R/W, DVD, and BluRay.' }
    ]
  },
  {
    id: 'tape',
    title: 'Magnetic Tape',
    icon: Disc,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    content: 'Extremely high capacity, very slow serial access storage. Used primarily for archival and backup.',
    subItems: [
      { title: 'Formats', desc: 'DDS, DAT, AIT, Mammoth, DLT, and LTO.' }
    ]
  }
];
