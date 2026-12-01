import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  gla,
  helpyChat,
  amazonClone,
  tickTacToe,
  rockPaperScissor,
  currencyConverter,
  weatherApp,
  vCall,
  brainBoard,
  imageHub,
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'tech',
    title: 'Skills',
  },
  {
    id: 'work',
    title: 'Education',
  },

  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'Web Developer',
    icon: web,
  },
  {
    title: 'Software Engineer',
    icon: mobile,
  },
  {
    title: 'Backend Developer',
    icon: backend,
  },
  {
    title: 'MERN Stack',
    icon: creator,
  },
];

const technologies = [
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },
  {
    name: 'Tailwind CSS',
    icon: tailwind,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'MongoDB',
    icon: mongodb,
  },
  {
    name: 'git',
    icon: git,
  },
];

const experiences = [
  {
    title: 'B.Tech Computer Science Student',
    company_name: 'GLA University',
    icon: gla,
    iconBg: '#383E56',
    date: 'Aug 2021 - July 2025',
    points: [
      ' Proficient in key computer science domains, including Operating Systems (OS), Database Management Systems (DBMS), Computer Networks (CN), and Data Structures and Algorithms (DSA), showcasing a solid academic background.',
      ' Well-versed in Java, with hands-on experience in core Java concepts and Java 8+ features, enabling efficient problem-solving and application development.',
      'Gained foundational knowledge and practical understanding of Machine Learning concepts, equipping me to explore and contribute to AI-driven solutions.',
      'Acquired proficiency in the MERN stack (MongoDB, Express.js, React, Node.js), enabling the development of end-to-end web applications with modern technologies.',
    ],
  },
];

const projects = [
  {
    name: 'Brain Board',
    description:
      "A modern Notion clone featuring real-time collaboration, block-based editing, and authentication, built with React, NodeJS, and Convex for seamless document management and team collaboration.",
    tags: [
      {
        name: 'react',
        color: 'bg-orange-500/20 text-orange-400',
      },
      {
        name: 'convex',
        color: 'bg-green-500/20 text-green-400',
      },
      {
        name: 'clerk',
        color: 'bg-pink-500/20 text-pink-400',
      },
    ],
    image: brainBoard,
    source_code_link: 'https://github.com/luckyverma09/brain-board',
  },

  {
    name: 'Vcall',
    description:
      "A modern video conferencing application that leverages ZEGOCLOUD's real-time communication API for seamless audio-video interactions and high-quality streaming capabilities with Firebase backend.",
    tags: [
      {
        name: 'react',
        color: 'bg-blue-500/20 text-blue-400',
      },
      {
        name: 'nodejs',
        color: 'bg-green-500/20 text-green-400',
      },
      {
        name: 'zegocloud',
        color: 'bg-pink-500/20 text-pink-400',
      },
      {
        name: 'firebase',
        color: 'bg-orange-500/20 text-orange-400',
      },
    ],
    image: vCall,
    source_code_link: 'https://github.com/luckyverma09/vcall',
  },

  {
    name: 'Image Hub',
    description:
      'A web application that allows users to upload, view, share, and delete images. Built using Next.js with Cloudinary integration and Clerk authentication.',
    tags: [
      {
        name: 'react',
        color: 'bg-blue-500/20 text-blue-400',
      },
      {
        name: 'typescript',
        color: 'bg-orange-500/20 text-orange-400',
      },
      {
        name: 'cloudinary',
        color: 'bg-green-500/20 text-green-400',
      },
    ],
    image: imageHub,
    source_code_link: 'https://github.com/luckyverma09/image-hub',
  },

  {
    name: 'Helpy Chat',
    description:
      "A MERN stack chatbot powered by OpenAI's API, featuring real-time responses and JWT authentication for natural language interactions.",
    tags: [
      {
        name: 'react',
        color: 'bg-blue-500/20 text-blue-400',
      },
      {
        name: 'mongodb',
        color: 'bg-green-500/20 text-green-400',
      },
      {
        name: 'express',
        color: 'bg-orange-500/20 text-orange-400',
      },
      {
        name: 'openai',
        color: 'bg-pink-500/20 text-pink-400',
      },
    ],
    image: helpyChat,
    source_code_link: 'https://github.com/luckyverma09/HelpyChatProject',
  },

  {
    name: 'Weather App',
    description:
      'Stay informed with real-time weather conditions through this streamlined web application built with HTML, CSS, and JavaScript integrating OpenWeatherMap API.',
    tags: [
      {
        name: 'html',
        color: 'bg-orange-500/20 text-orange-400',
      },
      {
        name: 'css',
        color: 'bg-green-500/20 text-green-400',
      },
      {
        name: 'javascript',
        color: 'bg-pink-500/20 text-pink-400',
      },
      {
        name: 'api',
        color: 'bg-blue-500/20 text-blue-400',
      },
    ],
    image: weatherApp,
    source_code_link: 'https://github.com/luckyverma09/Weather-App',
  },

  {
    name: 'Currency Converter',
    description:
      'Experience real-time currency conversions with live exchange rates, interactive flag displays, and an intuitive interface built with HTML5, CSS3, and JavaScript.',
    tags: [
      {
        name: 'html',
        color: 'bg-green-500/20 text-green-400',
      },
      {
        name: 'css',
        color: 'bg-blue-500/20 text-blue-400',
      },
      {
        name: 'javascript',
        color: 'bg-pink-500/20 text-pink-400',
      },
      {
        name: 'api',
        color: 'bg-orange-500/20 text-orange-400',
      },
    ],
    image: currencyConverter,
    source_code_link: 'https://github.com/luckyverma09/Currency-Converter',
  },

  {
    name: 'Tic Tac Toe',
    description:
      'A classic Tic-Tac-Toe game implementation using HTML, CSS, and JavaScript where two players take turns to play and try to win.',
    tags: [
      {
        name: 'html',
        color: 'bg-pink-500/20 text-pink-400',
      },
      {
        name: 'css',
        color: 'bg-green-500/20 text-green-400',
      },
      {
        name: 'javascript',
        color: 'bg-blue-500/20 text-blue-400',
      },
    ],
    image: tickTacToe,
    source_code_link: 'https://github.com/luckyverma09/Tic-Tac-Toe/',
  },

  {
    name: 'Rock Paper Scissors',
    description:
      'Challenge the computer in this classic Rock, Paper, Scissors web game featuring real-time score tracking and a sleek responsive design.',
    tags: [
      {
        name: 'html',
        color: 'bg-orange-500/20 text-orange-400',
      },
      {
        name: 'css',
        color: 'bg-green-500/20 text-green-400',
      },
      {
        name: 'javascript',
        color: 'bg-blue-500/20 text-blue-400',
      },
    ],
    image: rockPaperScissor,
    source_code_link: 'https://github.com/luckyverma09/Rock-Paper-Scissors/',
  },

  {
    name: 'Amazon UI Clone',
    description:
      'A simplified clone of the Amazon website created using HTML and CSS only, serving as a practice project for front-end web development.',
    tags: [
      {
        name: 'html',
        color: 'bg-green-500/20 text-green-400',
      },
      {
        name: 'css',
        color: 'bg-pink-500/20 text-pink-400',
      },
      {
        name: 'javascript',
        color: 'bg-orange-500/20 text-orange-400',
      },
    ],
    image: amazonClone,
    source_code_link: 'https://github.com/luckyverma09/Amazon_clone?tab=readme-ov-filet',
  },
];

export { services, technologies, experiences, projects };