// All project info lives here. The cards, the detail popup and the gallery
// are all built from this list, so adding a project = adding one object.
import tvLoginPage from '../assets/images/TVLoginPage.png';
import tvLoginScreen from '../assets/images/TVLoginScreen.png';
import tvEvents from '../assets/images/TvEvents.png';
import tvVolImport from '../assets/images/TvVolImport.png';
import tvVolMain from '../assets/images/TVVolMain.png';
import tvQrCheckIn from '../assets/images/TvQRCheckIn.png';
import tvVolEvent from '../assets/images/TvVolEvent.png';
import tvQrScanning from '../assets/images/TvQRScanning.png';
import tvEventAttended from '../assets/images/TvEventAttended.png';
import gameMain from '../assets/images/UWPGameMainPage.png';
import gameProfile from '../assets/images/UWPProfil.png';
import gameDifficulty from '../assets/images/UWPDifTile.png';
import powerBi from '../assets/images/PowerBI.png';

export const projects = [
  {
    id: 'tomorrows-voices',
    title: 'Choir & Volunteer Management System',
    category: 'Web Development',
    summary:
      'Engineered a full-stack .NET MVC web application for managing singers, choirs, and volunteer data. Implemented advanced features including archival system and bulk data upload via Excel integration.',
    description:
      'Engineered a full-stack .NET MVC web application for managing singers, choirs, and volunteer data. Implemented advanced features including archival system and bulk data upload via Excel integration. Features include volunteer tracking, choir management, archival data system, Excel bulk upload, and role-based access control.',
    cover: tvLoginPage,
    coverAlt: 'Tomorrows Voices Management System',
    images: [tvLoginPage, tvLoginScreen, tvEvents, tvVolImport, tvVolMain, tvQrCheckIn, tvVolEvent, tvQrScanning, tvEventAttended],
    tags: ['ASP.NET MVC', 'Entity Framework', 'Bootstrap'],
    technologies: ['C#', 'Entity Framework', 'SQLite', 'MVC Design Pattern', 'Bootstrap', 'ASP.NET'],
    skills: [
      'Full-Stack Web Development',
      'MVC Architecture',
      'Database Design',
      'Role-Based Authentication',
      'Excel Data Import',
      'User Management Systems',
    ],
    link: 'https://tomorrowsvoicesbysemicolon.azurewebsites.net',
  },
  {
    id: 'hauntwood-hop',
    title: '2D Game (UWP)',
    category: 'Desktop Application',
    summary:
      'Developed an interactive 2D game application featuring physics engine, collision detection, and dynamic difficulty progression.',
    description:
      'Developed an interactive 2D game application featuring physics engine, collision detection, and dynamic difficulty progression. Implemented OOP design patterns, state management, and real-time UI rendering. Applied event-driven programming and optimized algorithms for smooth gameplay.',
    cover: gameMain,
    coverAlt: 'Hauntwood Hop - UWP 2D Game',
    images: [gameMain, gameProfile, gameDifficulty],
    tags: ['C#', 'UWP', 'XAML'],
    technologies: ['C#', 'UWP', 'XAML'],
    skills: [
      'Object-Oriented Design',
      'Event-driven Programming',
      'State Management',
      'Physics Engine Integration',
      'Game Loop Implementation',
      'Collision Detection',
    ],
    link: null,
  },
  {
    id: 'power-bi',
    title: 'Business Intelligence Dashboard',
    category: 'Data Visualization',
    summary:
      'Created a comprehensive Power BI dashboard for Conteso Retailers with interactive data visualizations and real-time KPI tracking.',
    description:
      'Created a comprehensive Power BI dashboard for Conteso Retailers, featuring interactive data visualizations including profit analysis by month, product category performance, sales channel breakdowns, and top/bottom selling products. Implemented dynamic filters for year and quarter selection with real-time KPI tracking.',
    cover: powerBi,
    coverAlt: 'Power BI Business Intelligence Dashboard',
    images: [powerBi],
    tags: ['Power BI', 'Data Analysis', 'Dashboard Design'],
    technologies: ['Power BI', 'Data Visualization', 'Business Intelligence', 'Data Analysis', 'Dashboard Design'],
    skills: [
      'Data Analysis and Visualization',
      'Business Intelligence',
      'Dashboard Design',
      'KPI Tracking',
      'Interactive Reports',
      'Data Modeling',
    ],
    link: null,
  },
];
