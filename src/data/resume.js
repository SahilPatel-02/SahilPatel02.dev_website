// Everything shown on the Resume page.
export const objective =
  'Detail-oriented Computer Programming & Analysis professional with hands-on experience in C#, UWP, and ASP.NET MVC. Skilled in object-oriented design, event-driven programming, and database management. Passionate about building interactive applications and optimizing performance.';

export const technicalSkills = [
  { title: 'Programming Languages', tags: ['C', 'C++', 'C#', 'Python', 'JavaScript', 'R'] },
  { title: 'Web Technologies', tags: ['HTML', 'CSS', 'ASP.NET MVC', 'jQuery', 'Bootstrap'] },
  { title: 'Database Management', tags: ['MongoDB', 'SQLite', 'MySQL', 'SQL Server', 'Data Warehouse'] },
  {
    title: 'Frameworks & Tools',
    tags: ['Entity Framework', '.NET MAUI', 'MVVM', 'Swagger', 'Visual Studio', 'GitHub', 'UML', 'Web API'],
  },
  { title: 'Data Visualization', tags: ['Matplotlib', 'PySpark', 'Power BI'] },
];

export const education = [
  {
    title: 'Advanced Diploma in Computer Programming & Analysis',
    date: '2023 – 2025',
    org: 'Niagara College, Welland, ON | Cumulative GPA: 82%',
    details: ['Focused on software development, system analysis, and database management using industry best practices.'],
  },
];

// "facts" are the bold label + text lines under each project.
export const keyProjects = [
  {
    title: 'Gym Management System (ASP.NET MVC)',
    details: [
      'Developed a comprehensive .NET MVC web application for managing gym operations, member profiles, and facility scheduling. Implemented scalable architecture using Entity Framework with relational database design.',
    ],
    facts: [
      ['Technologies', 'C#, Entity Framework, SQLite, MVC Design Pattern, Bootstrap, ASP.NET'],
      ['Key Features', 'User authentication, member management, class scheduling, automated notifications'],
    ],
  },
  {
    title: 'Choir & Volunteer Management System | Client: Tomorrows Voices',
    details: [
      'Engineered a full-stack .NET MVC web application for managing singers, choirs, and volunteer data. Implemented advanced features including archival system and bulk data upload via Excel integration.',
    ],
    facts: [
      ['Technologies', 'C#, Entity Framework, SQLite, MVC Design Pattern, Bootstrap, ASP.NET'],
      ['Key Features', 'Volunteer tracking, choir management, archival data system, Excel bulk upload, role-based access control'],
    ],
  },
  {
    title: '2D Game (UWP) | C#, UWP, XAML',
    details: [
      'Developed an interactive 2D game application featuring physics engine, collision detection, and dynamic difficulty progression.',
    ],
    facts: [
      ['Technologies', 'C#, UWP, XAML'],
      ['Architecture', 'OOP design patterns, state management, real-time UI rendering'],
      ['Optimization', 'Event-driven programming, algorithm optimization for smooth gameplay'],
    ],
  },
  {
    title: 'Business Intelligence Dashboard',
    details: [
      'Created a comprehensive Power BI dashboard for Conteso Retailers with interactive data visualizations and real-time KPI tracking',
    ],
    facts: [['Technologies Used', 'Power BI, Data Analysis, Dashboard Design']],
  },
];

export const experience = [
  { title: 'Store Associate', date: 'November 2023 - Present', org: 'Dollarama - Niagara Falls, ON', details: [] },
];

export const additional = {
  languages: 'English, Hindi, Gujarati',
  certifications: 'C and C++',
};
