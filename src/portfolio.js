/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Maryam Waheed",
  title: "Hi all, I'm Maryam",
  subTitle: emoji(
    "A passionate Full Stack Developer 🚀 with expertise in building modern web applications and a keen interest in AI, automation, and scalable tech solutions that solve real-world problems"
  ),
  // resumeLink:
  //   "https://drive.google.com/file/d/11i71HeJExT7x2PFf4BNDimAoen7SD2Eu/view?usp=drive_link", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Maryam-5462",
  linkedin: "https://www.linkedin.com/in/maryam-waheed-e0",
  gmail: "maryamwaheed535@gmail.com",
  // gitlab: "https://gitlab.com/saadpasta",
  // facebook: "https://www.facebook.com/saad.pasta7",
  // medium: "https://medium.com/@saadpasta",
  // stackoverflow: "https://stackoverflow.com/users/10422806/saad-pasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    // emoji(
    //   "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    // ),
    // emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
    // emoji(
    //   "⚡ Integration of third party services such as Firebase/ AWS / Digital Ocean"
    // )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */
  softwareSkills: [
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "React.js",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-leaf" // Or use custom icon
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "NPM",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "OOP (Java/C++)",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Data Structures & Algorithms",
      fontAwesomeClassname: "fas fa-project-diagram"
    },
    {
      skillName: "Operating Systems",
      fontAwesomeClassname: "fas fa-laptop-code"
    },
    {
      skillName: "Software Engineering",
      fontAwesomeClassname: "fas fa-project-diagram"
    },
    {
      skillName: "Database Systems",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Web Engineering",
      fontAwesomeClassname: "fas fa-globe"
    },
    {
      skillName: "Internet Programming",
      fontAwesomeClassname: "fas fa-network-wired"
    },
    {
      skillName: "HCI (UI/UX Basics)",
      fontAwesomeClassname: "fas fa-users"
    },
    {
      skillName: "Linear Algebra",
      fontAwesomeClassname: "fas fa-square-root-alt"
    },
    {
      skillName: "Probability & Statistics",
      fontAwesomeClassname: "fas fa-chart-line"
    },
    {
      skillName: "n8n Automation",
      fontAwesomeClassname: "fas fa-project-diagram"
    },
    {
      skillName: "MERN Stack",
      fontAwesomeClassname: "fab fa-node-js"
    },
    {
      skillName: "Angular",
      fontAwesomeClassname: "fab fa-angular"
    },
    {
      skillName: "Tailwind CSS",
      fontAwesomeClassname: "fas fa-wind"
    },
    {
      skillName: "WordPress",
      fontAwesomeClassname: "fab fa-wordpress"
    },
    {
      skillName: "Canva",
      fontAwesomeClassname: "fas fa-paint-brush"
    },
    {
      skillName: "Figma",
      fontAwesomeClassname: "fab fa-figma"
    }
  ],

  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "University of the Punajab",
      logo: require("./assets/images/uni.jpeg"),
      subHeader: "Bechelors in Software Engineering",
      duration: "September 2022 - April 2026",
      desc: "Currently pursuing a degree in Software Engineering with a focus on full-stack development and applied AI.",
      descBullets: [
        "Maintaining a strong academic record with top-tier CGPA",
        "Actively involved in tech clubs and software projects"
      ]
    },
    {
      schoolName: "Punjab Group of College",
      logo: require("./assets/images/pgc.png"),
      subHeader: "Fsc Pre-Engineering",
      duration: "July 2020 - April 2022",
      desc: "Recognized among the Top 12 students in Lahore Board before joining university.",
      descBullets: ["Ranked in the top 0.01% out of thousands of candidates",
        "Awarded merit-based admission due to academic excellence"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "85%"
    },
    {
      Stack: "Programming",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Full Stack Developer",
      company: "Liztek",
      companylogo: require("./assets/images/Liztek.png"),
      date: "Dec 2025 – January 2026",
      desc: "Full-Stack Developer specializing in React.js, Django, and Django REST Framework.",
      descBullets: [
        "Delivered full-stack solutions using React.js, Next.js, Django, and Django REST Framework.",
        "Designed and secured RESTful APIs with JWT-based authentication and authorization.",

      ]
    },
    {
      role: "Front-End intern",
      company: "Nexterse",
      companylogo: require("./assets/images/Nexterse.png"),
      date: "July 2025 – August 2025",
      desc: "Developed frontend applications using React.js and Next.js, focusing on clean UI design, reusable components, and an optimized user experience.",
      descBullets: ["Collaborated in an Agile, cross-functional team environment to deliver scalable, user-centric features, contributing to performance improvements and overall product quality."]
    },
    {
      role: "AI Enhanced Web Development Intern",
      company: "Nexium",
      companylogo: require("./assets/images/Nexium.png"),
      date: "June 2025 – July 2025",
      desc: "Worked on a full-stack AI web app using Next.js, Supabase, MongoDB, and n8n for automation.",
      descBullets: [
        "Developed AI-powered web applications using Next.js 15, Supabase, MongoDB, and n8n.",
        "Implemented automation workflows, and seamless CI/CD deployment."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "SOME STARTUPS AND COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      image: require("./assets/images/Resume_tailor.jpg"), // placeholder image
      projectName: "Resume Tailor",
      projectDesc: "An AI-powered web app to tailor resumes to job descriptions using n8n, Supabase, and MongoDB.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Maryam-5462/Nexium_MaryamWaheed_Assignemnt-03_FP" },
        { name: "Live Demo", url: "https://www.loom.com/share/2edfb51a855947128c75945a032eb97e?sid=47abdaa6-278d-40d1-8520-43b88a418310" }
      ]
    },
    {
      image: require("./assets/images/Blog_Summarizer.jpg"), // placeholder image
      projectName: "Blog Summarizer",
      projectDesc: "A web app that scrapes blogs, simulates AI summarization, translates to Urdu, and stores data using Supabase & MongoDB.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Maryam-5462/Nexium_MaryamWaheed_Summarise" },
        { name: "Live Demo", url: "https://nexium-maryam-waheed-summarise-51pu.vercel.app/internship/assignment-02" }
      ]
    },
    {
      image: require("./assets/images/bms.jpg"), // placeholder image
      projectName: "Bakery Management System",
      projectDesc: "A full-stack bakery app where users place orders and admins manage inventory and track orders.Built with ASP.NET MVC, SQL Server, and Bootstrap for a responsive UI.Supports product search, cart, checkout, and order history features.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Maryam-5462/Bakery_Management_System" },
        { name: "Live Demo", url: "https://drive.google.com/file/d/1AWv3iF2gXlade1SweMDfsw_HFcZ5Xvce/view?usp=drive_link" }
      ]
    }
    ,
    {
      image: require("./assets/images/lms.png"), // placeholder image
      projectName: "Library Management System",
      projectDesc: "A Java-based Library Management System using Servlets, JSP, HTML/CSS, and JDBC. Features include session-based login, book/member management, and responsive UI with Bootstrap.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Maryam-5462/Bakery_Management_System" },
        // { name: "Live Demo", url: "https://drive.google.com/file/d/1AWv3iF2gXlade1SweMDfsw_HFcZ5Xvce/view?usp=drive_link" }
      ]

    },
    {
      image: require("./assets/images/jobportal.png"), // placeholder image
      projectName: "Job Portal",
      projectDesc: "A full-stack job portal built with ASP.NET Core and Angular. Supports applicant registration, role-based login, job listings, and resume uploads with a responsive UI.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Maryam-5462/JobPortal" },
        // { name: "Live Demo", url: "https://drive.google.com/file/d/1AWv3iF2gXlade1SweMDfsw_HFcZ5Xvce/view?usp=drive_link" }
      ]

    }, 
    {
      image: require("./assets/images/scraping.png"), // placeholder image
      projectName: "Scraping Project",
      projectDesc: "A Python-based web scraping project using Selenium and Django to extract data from websites and store it in a database.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/Maryam-5462/Job-portal-web-scraping" },
        // { name: "Live Demo", url: "https://drive.google.com/file/d/1AWv3iF2gXlade1SweMDfsw_HFcZ5Xvce/view?usp=drive_link" }
      ]

    }

  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "HP Certificate",
      subtitle:
        "Completed the HP LIFE online course on Data Science and Analytics, covering key concepts like data handling, interpretation, and decision-making using real-world business examples.",
      image: require("./assets/images/hpLifeLogo.jpg"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/11i71HeJExT7x2PFf4BNDimAoen7SD2Eu/view?usp=drive_link"
        }
        //,
        // {
        //   name: "Award Letter",
        //   url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        // },
        // {
        //   name: "Google Code-in Blog",
        //   url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        // }
      ]
    },
    {
      title: "Code fest junior competition",
      subtitle:
        "Awarded this certificate for participating in the Code Fest Junior Competition 2023 held on January 27th, 2023, organized by Google Developer Student Clubs (GDSC), FCIT Lahore.",
      image: require("./assets/images/gdsc1.png"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "Certificate",
          url: "https://drive.google.com/file/d/1PB-n-iyhJvDejuq_Ry2BZSs4W5f7q1ez/view?usp=drive_link"
        }
      ]
    }
    //,

    // {
    //   title: "PWA Web App Developer",
    //   subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
    //   image: require("./assets/images/pwaLogo.webp"),
    //   imageAlt: "PWA Logo",
    //   footerLink: [
    //     {name: "Certification", url: ""},
    //     {
    //       name: "Final Project",
    //       url: "https://pakistan-olx-1.firebaseapp.com/"
    //     }
    //   ]
    // }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  number: "+92-3224286545",
  email_address: "maryamwaheed535@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
