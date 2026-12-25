import { Icons } from '@/components/icons';

export const links = [
  {
    name: 'Home',
    hash: '#home',
  },
  {
    name: 'About',
    hash: '#about',
  },
  {
    name: 'Projects',
    hash: '#projects',
  },
  {
    name: 'Experience',
    hash: '#experience',
  },
  {
    name: 'Contact',
    hash: '#contact',
  },
] as const;

export const projectsData = [
  {
    image: '/projects/bisaIndonesia.png',
    title: 'BISA INDONESIA',
    description:
      'Website about Caring for the Environment in accordance with SDG point 15.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    links: {
      preview: 'https://elginbrian.github.io/DDAP-BISA-INDONESIA',
      github: 'https://github.com/elginbrian/DDAP-BISA-INDONESIA/',
    },
  },
  {
    image: '/projects/EM.png',
    title: 'EM UB 2024',
    description:
      'Created a fully responsive magazine & company profile video page for EM UB 2024, optimized for all devices.',
    technologies: ['React.js', 'Tailwind', 'Inertia.js'],
    links: {
      preview: 'https://em.ub.ac.id/',
      github: 'https://github.com/Eksekutif-Mahasiswa-UB/emubWeb',
    },
  },
  {
    image: '/projects/unikahidha.png',
    title: 'UNIKAHIDHA 2024',
    description:
      'Unikahidha website that focuses on Hindu spiritual and cultural development at Brawijaya University.',
    technologies: ['React', 'Inertia.js', 'Laravel', 'Tailwind', 'MySQL'],
    links: {
      preview: 'https://unikahidha.ub.ac.id/',
      github: 'https://github.com/UNIKAHIDHAUB/WebUK2024',
    },
  },
  {
    image: '/projects/game_queue.png',
    title: 'Game Queue',
    description:
      'GameQueue lets UB students easily book Game Corner consoles in real-time with quick admin approval.',
    technologies: ['Java', 'Kotlin', 'Firebase', 'Android'],
    links: {
      preview: 'https://youtu.be/hwlHg0BkWIM',
      github: 'https://github.com/PressToCode/GameQueue',
    },
  },
  {
    image: '/projects/itfest-logo.png',
    title: 'IT FEST 2025',
    description:
      'IT FEST 2025 is a national tech competition that encourages youth to create innovative, impactful solutions.',
    technologies: ['Next.js', 'Tailwind', 'Go', 'TypeScript'],
    links: {
      preview: 'https://itfest-filkom.com',
      github: 'https://github.com/syaquiii/IT-FEST-2025/',
    },
  },
  {
    image: '/projects/DesaSenggreng.png',
    title: 'Desa Senggreng',
    description:
      'Senggreng village website showcasing tourism, culture, and local small businesses',
    technologies: ['Next.js', 'Tailwind', 'TypeScript'],
    links: {
      preview: 'https://desa-senggreng.vercel.app',
      github: 'https://github.com/Weedanta/Desa-Senggreng',
    },
  },
  {
    image: '/projects/LogoRabraw.png',
    title: 'Raja Brawijaya',
    description:
      'Smart Website for Managing attendance and meals for 850+ committee with speed, accuravy, and ease',
    technologies: ['Next.js', 'Tailwind', 'TypeScript'],
    links: {
      github: 'https://github.com/RAJA-Brawijaya-2025/INTERNALAJA/',
    },
  },
  {
    image: '/projects/kbmdsi.webp',
    title: 'KBMDSI 2025',
    description:
      'Official KBMDSI 2025 website built as a central platform for organizational information and activities.',
    technologies: ['Laravel', 'React', 'Tailwind', 'MySQL'],
    links: {
      preview: 'https://kbmdsi.ub.ac.id/',
      github: 'https://github.com/KBMDSI/KBMDSI_NEWBANGET',
    },
  },
  {
    image: '/projects/tinisalon.webp',
    title: 'Tini Salon Medan',
    description:
      'Tini Salon Medan website built as a profile for beauty programs and professional style suggestions.',
    technologies: ['Nextjs', 'Typescript', 'Shadcnx', 'Tailwind'],
    links: {
      preview: 'https://tinisalonmedan.baguswedanta.com',
      github: 'https://github.com/Weedanta/TiniSalon',
    },
  },
  {
    image: '/projects/doltrip.png',
    title: 'DolTrip Lovina',
    description:
      'An online booking platform for dolphin watching and snorkeling adventures.',
    technologies: ['Vite', 'TypeScript', 'Tailwind'],
    links: {
      preview: 'https://doltriplovina.my.id',
      github: 'https://github.com/Weedanta/Dolphin',
    },
  },
  {
    image: '/projects/DolphinLovinaDewata.png',
    title: 'Dolphin Lovina Dewata',
    description:
      'A booking website for sunrise dolphin watching, swimming, and snorkeling trips in Lovina, North Bali.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind'],
    links: {
      preview: 'https://dolphinlovinadewata-aldi.vercel.app',
      github: '#',
    },
  },
  {
    image: '/projects/AnsBalon.png',
    title: 'Ans Balon',
    description:
      'A landing page for a local MSME balloon business, showcasing custom bouquets and gifts.',
    technologies: ['Next.js', 'Tailwind', 'Framer Motion'],
    links: {
      preview: 'https://ansbalonsingaraja.web.id',
      github: '#',
    },
  },
  {
    image: '/projects/Learn2Love.jpg',
    title: 'Learn2Love',
    description:
      'A safe and welcoming platform for women to move, reflect, connect honestly, and grow together.',
    technologies: ['Next.js', 'Supabase', 'Framer Motion'],
    links: {
      preview: 'https://learn2-love.vercel.app',
      github: '#',
    },
  },
  {
    image: '/projects/PoseCashier.webp',
    title: 'PoseCashier',
    description:
      'A store management system for inventory tracking, sales transactions, and expense management.',
    technologies: ['Kotlin', 'Supabase', 'Android'],
    links: {
      preview: '#',
      github: 'https://github.com/PressToCode/pamt-pos-kasir-ktx-app',
    },
  },
  {
    image: '/projects/KubuHobbit.png',
    title: 'Kubu Hobbit',
    description:
      'A tourism website for the hobbit house village in Pedawa, Bali, with activities, local MSMEs, and online ticket booking.',
    technologies: ['Laravel', 'React', 'Inertia.js', 'Tailwind'],
    links: {
      preview: 'https://kubuhobbit.com',
      github: '#',
    },
  },
  {
    image: '/projects/LovinaSky.svg',
    title: 'Lovina Sky',
    description:
      'A property site for Lovina Sky Villas & Residence in North Bali, showing villa clusters and booking site visits.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase'],
    links: {
      preview: 'https://lovinasky.com',
      github: '#',
    },
  },
  {
    image: '/projects/Kawal.svg',
    title: 'Kawal',
    description:
      'Built the backend for a petition platform: ID-verified citizens, petitions, and supporter counts that require an official response at 10,000.',
    technologies: ['Rust', 'PostgreSQL', 'Redis', 'Gemini API'],
    links: {
      preview: 'https://kawal.site',
      github: 'https://github.com/Weedanta/BE-Kawal',
    },
  },
  {
    image: '/projects/SailToBanyuning.webp',
    title: 'Sail to Banyuning',
    description:
      'A 3D browser game version of my portfolio: sail a ship between islands to explore my work, race, and fight a kraken.',
    technologies: ['Three.js', 'TypeScript', 'Vite', 'Blender'],
    links: {
      preview: 'https://play.baguswedanta.com',
      github: '#',
    },
  },
  {
    image: '/projects/TheBold.svg',
    title: 'The Bold',
    description:
      'A perfume catalog with a short scent quiz that matches visitors to a variant, plus ordering through WhatsApp.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase'],
    links: {
      preview: 'https://bold-parfum.vercel.app',
      github: 'https://github.com/Weedanta/Bold_Parfum',
    },
  },
  {
    image: '/projects/UMove.svg',
    title: 'U-Move',
    description:
      'A premium car rental site for Bali with private drivers, published rates, availability by date, and online booking.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase'],
    links: {
      preview: 'https://umoveid-edo.vercel.app',
      github: '#',
    },
  },
] as const;

export const experiencesData = [
  {
    title: 'IT Consultant Krisna Agung Property',
    location: 'Bali, Indonesia',
    description:
      'Designing an integrated HRIS covering performance tracking, payroll, profit and promotion management, WhatsApp integration, and AI features.',
    date: '2026',
  },
  {
    title: 'Backend Developer Dunia Prestasi',
    location: 'Bali, Indonesia',
    description:
      'Building the backend for Dunia Prestasi, to be developed further for web and mobile apps covering an LMS, payments, and exams.',
    date: '2026',
  },
  {
    title: 'Head of Information Technology Publication Department KBMDSI 2025',
    location: 'Malang City, East Java, Indonesia',
    description:
      "Responsible for leading the development of web publication platforms, designing digital architecture, optimizing content management, and directing web-based information technology publication strategies to increase the organization's digital visibility and interaction.",
    date: '2025',
  },
  {
    title: 'PIT RAJA BRAWIJAYA',
    location: 'Malang City, East Java, Indonesia',
    description:
      'PIT staff for RAJA Brawijaya 2025, contributing to the development of web-based attendance and operational systems used by 850+ committee members during the event.',
    date: '2025',
  },
  {
    title: 'Web Developer Tini Salon',
    location: 'Medan City, North Sumatra, Indonesia',
    description:
      'Built a company profile website for Tini Salon featuring service information and training programs, designed with a clean and responsive interface for easy content updates.',
    date: '2025',
  },
  {
    title: 'Lead Organizer Coding Services',
    location: 'Malang City, East Java, Indonesia',
    description:
      'Led the Coding Services program by managing the planning and development of multiple web platforms to support digital needs and improve coordination across KBMDSI departments.',
    date: '2025',
  },
  {
    title: 'Programmer Senggreng Village',
    location: 'Malang Regency, East Java, Indonesia',
    description:
      'Developed a village website for Desa Senggreng, including the village profile, information for 4 tourism destinations, and showcases for 4 local UMKM to support digital promotion and community outreach.',
    date: '2025',
  },
  {
    title: 'Front-End Developer IT FEST FILKOM',
    location: 'Malang City, East Java, Indonesia',
    description:
      'Developed a responsive competition registration website for IT FEST FILKOM, including team data management, category selection, and form validation to ensure accurate submissions and a smooth user experience.',
    date: '2025',
  },

  {
    title: 'Data Structure Algorithm Lab Assistant',
    location: 'Malang City, East Java, Indonesia',
    description:
      'Teaching Assistant for the Algorithm and Data Structure course, guiding 30+ students in understanding core concepts, assisting in lab sessions, grading, and supporting practical problem-solving activities.',
    date: '2025',
  },
  {
    title: 'SQL Programming Practicum Assistant FILKOM UB',
    location: 'Malang City, East Java, Indonesia',
    description:
      'As an SQL Practicum Assistant at FILKOM UB, I teach DDL and DML to 50+ students across 2 classes, guiding them in querying, CRUD operations, and efficient database structuring for scalable data management.',
    date: '2025',
  },
  {
    title: 'Speaker for the Sinau Bareng',
    location: 'Malang City, East Java, Indonesia',
    description:
      'As a speaker for the *Sinau Bareng* session attended by over 40 participants, I explained and discussed fundamental programming (Pemdas) problems, helping students strengthen their logic, algorithmic thinking, and problem-solving skills.',
    date: '2025',
  },
  {
    title: 'Advanced Programming Practicum Assistant',
    location: 'Malang City, East Java, Indonesia',
    description:
      'As an Advanced Programming Practicum Assistant, I teach OOP in Java to 35+ students, focusing on encapsulation, inheritance, polymorphism, and abstraction, while guiding them in building dynamic GUIs using Swing and JavaFX.',
    date: '2025',
  },
  {
    title: 'Basic Programming Practicum Assistant FILKOM UB',
    location: 'Malang City, East Java, Indonesia',
    description:
      'As a Basic Programming Practicum Assistant, I am responsible for teaching Java, guiding students in understanding basic programming concepts, explaining syntax, data structures, and software development methodologies, as well as providing practical directions and effective coding solutions to improve their programming skills.',
    date: '2024',
  },
  {
    title: 'Front End Developer UNIKAHIDHA 2024',
    location: 'Malang City, East Java, Indonesia',
    description:
      'As a web developer, I designed responsive article pages with React and Tailwind CSS, built a secure admin login system with password authentication, and developed a scalable CMS using Laravel and MySQL, optimizing performance and enhancing user experience through effective state management.',
    date: '2024',
  },
  {
    title: 'Staff of Internal Resource Development Department UNIKAHIDHA 2024',
    location: 'Malang City, East Java, Indonesia',
    description:
      "As a staff of UNIKAHIDHA's internal resource development department, I initiated the formation of a strong internal environment, focusing on improving the quality of the board through comprehensive internalization and building solid family ties between members, encouraging personal and collective growth of the organization.",
    date: '2024',
  },
  {
    title:
      'Ministry of Communication and Information Intern as Front-end Web Developer EM UB 2024',
    location: 'Malang City, East Java, Indonesia',
    description:
      'As a Ministry of Communication and Information Intern and Front-end Web Developer, I developed a company profile page with responsive video, creating an intuitive user interface with advanced video playback features, including playback controls, full-screen mode, and video quality adjustment for optimal user experience across multiple devices by using React and Tailwind CSS.',
    date: '2024',
  },
  {
    title: 'Assitant Coordinator of the Competition Division HBCC 2024',
    location: 'Malang City, East Java, Indonesia',
    description:
      'As the assistant coordinator of the competition division HBCC 2024, I contribute to the preservation of Hindu culture in the context of modern life, designing creative competitions that encourage the younger generation to explore and appreciate Hindu cultural heritage through various innovative and inspiring competition categories.',
    date: '2024',
  },
  {
    title:
      'Admin and Web Developer of Information Technology Publication Department KBMDSI 2024',
    location: 'Malang City, East Java, Indonesia',
    description:
      'The role of KBMDSI Admin and web developers is to channel digital information that turns articles into interesting content, through uploading, editing, and optimizing websites, with a focus on visual and informative quality, while learning React and Tailwind CSS for web development.',
    date: '2024',
  },
] as const;

export const skillsData = [
  { name: 'TypeScript', icon: <Icons.typescript className="size-12" /> },
  { name: 'React', icon: <Icons.react className="size-12" /> },
  { name: 'Laravel', icon: <Icons.laravel className="size-12" /> },
  { name: 'Go', icon: <Icons.go className="size-12" /> },
  { name: 'Rust', icon: <Icons.rust className="size-12" /> },
  { name: 'Python', icon: <Icons.python className="size-12" /> },
  { name: 'Java', icon: <Icons.java className="size-12" /> },
  { name: 'Kotlin', icon: <Icons.kotlin className="size-12" /> },
  { name: 'Flutter', icon: <Icons.flutter className="size-12" /> },
  { name: 'PostgreSQL', icon: <Icons.postgres className="size-12" /> },
  { name: 'Docker', icon: <Icons.docker className="size-12" /> },
  { name: 'CachyOS', icon: <Icons.cachyos className="size-12" /> },
] as const;
