const BASE_TEMPLATES = [
  {
    id: "classic-business",
    name: "Classic Professional",
    role: "Business Analyst, 5 years",
    layout: "classic",
    accent: "#1f2a44",
    tags: ["Experienced", "Business", "ATS-friendly"],
    description: "Single column, serif headings and a standard section order. The safest layout for hiring software.",
    resume: {
      name: "Ananya Verma",
      title: "Business Analyst",
      contact: ["ananya.verma@email.com", "+91 98765 43210", "Mumbai, India", "linkedin.com/in/ananyaverma"],
      summary:
        "Business analyst with 5 years of experience turning data into decisions for retail and fintech teams. Skilled in requirements gathering, SQL reporting and stakeholder communication.",
      skills: [
        ["Analysis", "Requirements gathering, process mapping, KPI tracking, A/B testing"],
        ["Tools", "SQL, Excel, Power BI, Jira, Confluence"],
        ["Strengths", "Stakeholder management, presentations, documentation"],
      ],
      experience: [
        {
          role: "Senior Business Analyst",
          company: "Orbit Analytics, Mumbai",
          years: "2022 to Present",
          points: [
            "Led requirements for a loyalty dashboard used by 40+ store managers.",
            "Cut weekly reporting time by 60% by automating Excel reports with SQL and Power BI.",
            "Worked with product and engineering to prioritize 25+ features per quarter.",
          ],
        },
        {
          role: "Business Analyst",
          company: "BrightPath Solutions, Pune",
          years: "2019 to 2022",
          points: [
            "Mapped 12 core processes and found fixes that reduced order errors by 18%.",
            "Wrote user stories and acceptance criteria for 3 client-facing releases.",
          ],
        },
      ],
      education: [
        ["MBA, Business Analytics", "City Business School", "2017 to 2019"],
        ["B.Com", "State University", "2014 to 2017"],
      ],
      extras: { title: "Certifications", items: ["Certified Business Analysis Professional (CBAP)", "Microsoft Power BI Data Analyst"] },
    },
  },
  {
    id: "minimal-marketing",
    name: "Clean Minimal",
    role: "Digital Marketer, 3 years",
    layout: "minimal",
    accent: "#2563eb",
    tags: ["Experienced", "Business", "ATS-friendly"],
    description: "Plenty of white space and bold blue headings. Easy to scan in a few seconds.",
    resume: {
      name: "Rohan Mehta",
      title: "Digital Marketing Executive",
      contact: ["rohan.mehta@email.com", "+91 91234 56780", "Bengaluru, India", "linkedin.com/in/rohanmehta"],
      summary:
        "Digital marketer with 3 years of experience in SEO, paid campaigns and email marketing. Grew organic traffic and lowered cost per lead for B2B and e-commerce brands.",
      skills: [
        ["Channels", "SEO, Google Ads, Meta Ads, email marketing, content marketing"],
        ["Tools", "Google Analytics, Search Console, Mailchimp, SEMrush, Canva"],
      ],
      experience: [
        {
          role: "Digital Marketing Executive",
          company: "Pixel & Co. Agency",
          years: "2023 to Present",
          points: [
            "Grew organic traffic by 85% in 10 months through keyword research and content updates.",
            "Managed a ₹4 lakh monthly ad budget and lowered cost per lead by 22%.",
            "Built a 6-step email series that raised open rates from 18% to 31%.",
          ],
        },
        {
          role: "Marketing Intern",
          company: "GreenLeaf Foods",
          years: "2022 to 2023",
          points: ["Created 60+ social posts and tracked weekly engagement for each campaign."],
        },
      ],
      education: [["BBA, Marketing", "National College of Management", "2019 to 2022"]],
      extras: { title: "Certifications", items: ["Google Analytics Certification", "HubSpot Content Marketing"] },
    },
  },
  {
    id: "student-tech",
    name: "Fresher Starter",
    role: "B.Tech student or fresher",
    layout: "student",
    accent: "#2563eb",
    tags: ["Fresher", "Tech", "ATS-friendly"],
    description: "Puts education and projects first, for freshers with little or no work experience.",
    resume: {
      name: "Karan Malhotra",
      title: "B.Tech Computer Science Student",
      contact: ["karan.m@email.com", "+91 98765 11122", "github.com/karanm", "linkedin.com/in/karanm"],
      summary: "",
      skills: [
        ["Languages", "Python, Java, C, JavaScript"],
        ["Web", "HTML, CSS, React, FastAPI"],
        ["Tools", "Git, GitHub, VS Code, Postman"],
      ],
      projects: [
        {
          name: "AI Resume Analyzer",
          stack: "React, FastAPI, scikit-learn",
          points: [
            "Built a full-stack app that scores resumes against job descriptions using TF-IDF.",
            "Returned results in under 3 seconds with a lightweight keyword pipeline.",
          ],
        },
        {
          name: "Library Management System",
          stack: "Java, MySQL",
          points: [
            "Designed 6 database tables and a console app handling 500+ book records.",
            "Applied OOP with separate classes for members, books and loans.",
          ],
        },
      ],
      education: [
        ["B.Tech, Computer Science", "Your College Name", "2024 to 2028"],
        ["Class 12, Science", "Your School Name", "2024"],
      ],
      extras: { title: "Achievements", items: ["Solved 150+ problems on coding platforms", "Member of the college coding club"] },
    },
  },
  {
    id: "sidebar-design",
    name: "Modern Sidebar",
    role: "Product Designer, 4 years",
    layout: "sidebar",
    accent: "#2563eb",
    dark: "#14233f",
    tags: ["Experienced", "Creative", "Modern"],
    description: "Two-column design with a dark sidebar. Looks sharp, but some ATS tools read columns poorly.",
    resume: {
      name: "Meera Nair",
      title: "Product Designer",
      contact: ["meera.nair@email.com", "+91 99887 76655", "Hyderabad, India", "meeranair.design"],
      summary:
        "Product designer with 4 years of experience designing mobile and web apps. I turn user research into simple flows that people finish.",
      skills: [
        ["Design", "UI design, UX research, wireframing, prototyping, design systems"],
        ["Tools", "Figma, FigJam, Adobe XD, Notion, Maze"],
      ],
      experience: [
        {
          role: "Product Designer",
          company: "Lumen Health App",
          years: "2022 to Present",
          points: [
            "Redesigned onboarding and raised completion from 54% to 73%.",
            "Built a design system with 80+ components used by 3 product squads.",
            "Ran 20+ usability tests and shipped fixes within each sprint.",
          ],
        },
        {
          role: "UI Designer",
          company: "Studio Kiln",
          years: "2020 to 2022",
          points: [
            "Designed websites and app screens for 15+ small-business clients.",
            "Delivered handoff files that cut developer questions by half.",
          ],
        },
      ],
      education: [["B.Des, Interaction Design", "Institute of Design", "2016 to 2020"]],
      extras: { title: "Awards", items: ["Winner, National Design Hackathon 2021", "Speaker, Local UX Meetup 2023"] },
    },
  },
  {
    id: "executive-ops",
    name: "Executive",
    role: "Operations Director, 15+ years",
    layout: "executive",
    accent: "#7c2d12",
    tags: ["Experienced", "Business", "ATS-friendly"],
    description: "A confident leadership layout with a core-competencies block and result-focused experience.",
    resume: {
      name: "Vikram Choudhary",
      title: "Director of Operations",
      contact: ["vikram.c@email.com", "+91 98111 22334", "Gurugram, India", "linkedin.com/in/vikramc"],
      summary:
        "Operations leader with 15+ years running supply chain and manufacturing teams of up to 250 people. Known for cutting cost, improving delivery times and growing strong managers.",
      skills: [
        ["Leadership", "Team building, change management, P&L ownership"],
        ["Operations", "Supply chain, lean six sigma, vendor negotiation, budgeting"],
        ["Systems", "SAP, Power BI, advanced Excel"],
      ],
      experience: [
        {
          role: "Director of Operations",
          company: "BlueRock Industries",
          years: "2018 to Present",
          points: [
            "Lead 250 people across 3 plants with a ₹180 crore annual budget.",
            "Reduced delivery time by 28% and cut logistics cost by ₹6 crore a year.",
            "Introduced lean practices that lowered defects from 4.1% to 1.7%.",
          ],
        },
        {
          role: "Senior Operations Manager",
          company: "Apex Components",
          years: "2013 to 2018",
          points: [
            "Managed a 90-member team and renegotiated 15 vendor contracts, saving 12%.",
            "Opened a new distribution center in 7 months, 2 months ahead of plan.",
          ],
        },
        {
          role: "Operations Manager",
          company: "Karma Logistics",
          years: "2009 to 2013",
          points: ["Ran daily dispatch for 400+ shipments with a 98% on-time rate."],
        },
      ],
      education: [
        ["MBA, Operations Management", "Institute of Management", "2007 to 2009"],
        ["B.E., Mechanical Engineering", "State Engineering College", "2003 to 2007"],
      ],
      extras: { title: "Certifications", items: ["Six Sigma Black Belt", "Project Management Professional (PMP)"] },
    },
  },
  {
    id: "tech-developer",
    name: "Developer",
    role: "Full Stack Developer, 3 years",
    layout: "tech",
    accent: "#0f766e",
    tags: ["Experienced", "Tech", "ATS-friendly"],
    description: "Skills-first layout for software engineers, with room for projects and measurable results.",
    resume: {
      name: "Aditya Rao",
      title: "Full Stack Developer",
      contact: ["aditya.rao@email.com", "+91 90000 12345", "github.com/adityarao", "linkedin.com/in/adityarao"],
      summary:
        "Full stack developer with 3 years of experience building fast, tested web apps with React and Node.js. Comfortable owning a feature from database to UI.",
      skills: [
        ["Languages", "JavaScript, TypeScript, Python, SQL"],
        ["Frontend", "React, Next.js, Tailwind CSS, Redux"],
        ["Backend", "Node.js, Express, FastAPI, REST APIs, PostgreSQL"],
        ["DevOps", "Git, Docker, GitHub Actions, AWS (EC2, S3)"],
      ],
      experience: [
        {
          role: "Software Engineer",
          company: "CloudNest Technologies",
          years: "2023 to Present",
          points: [
            "Built a React dashboard for 5,000+ users and cut page load time by 40%.",
            "Designed 20+ REST endpoints in Node.js with 85% test coverage.",
            "Set up CI/CD with GitHub Actions, reducing release time from 2 hours to 15 minutes.",
          ],
        },
        {
          role: "Software Developer Intern",
          company: "Fintrail Labs",
          years: "2022",
          points: ["Fixed 30+ bugs and added search and filters to an internal admin tool."],
        },
      ],
      projects: [
        {
          name: "TaskFlow",
          stack: "React, FastAPI, PostgreSQL",
          points: ["Kanban app with login, drag and drop and live updates, tested by 200+ users."],
        },
      ],
      education: [["B.Tech, Computer Science", "State Technical University", "2019 to 2023"]],
      extras: { title: "Achievements", items: ["Finalist, Smart India Hackathon 2022", "500+ GitHub contributions in 2024"] },
    },
  },
  {
    id: "creative-fresher",
    name: "Creative Band",
    role: "Graphic Designer, fresher",
    layout: "creative",
    accent: "#7c3aed",
    tags: ["Fresher", "Creative", "Modern"],
    description: "A bold color header with skill pills. Great for designers and other creative freshers.",
    resume: {
      name: "Isha Reddy",
      title: "Graphic Designer",
      contact: ["isha.reddy@email.com", "+91 97000 45566", "Chennai, India", "behance.net/ishareddy"],
      summary:
        "Visual communication graduate who loves branding and social media design. Built 10+ brand and campaign projects during college and an internship.",
      skills: [
        ["Design", "Branding, typography, layout, social media design, illustration"],
        ["Tools", "Photoshop, Illustrator, Figma, Canva, After Effects basics"],
      ],
      experience: [
        {
          role: "Design Intern",
          company: "Creative Hive Studio",
          years: "Jan to Mar 2025",
          points: [
            "Designed 40+ social posts for 5 small brands.",
            "Helped build a logo and color system for a cafe client.",
          ],
        },
      ],
      projects: [
        {
          name: "Chai Corner Brand Identity",
          stack: "Illustrator, Photoshop",
          points: ["Logo, menu and packaging set for a student-run cafe concept."],
        },
        {
          name: "Festival Campaign Posters",
          stack: "Photoshop, Canva",
          points: ["Series of 6 posters that reached 12,000 views on social media."],
        },
      ],
      education: [["B.A., Visual Communication", "College of Arts and Media", "2022 to 2025"]],
      extras: { title: "Achievements", items: ["Winner, inter-college poster contest 2024"] },
    },
  },
  {
    id: "clinical-nurse",
    name: "Healthcare",
    role: "Registered Nurse, 6 years",
    layout: "minimal",
    accent: "#0f766e",
    tags: ["Experienced", "Healthcare", "ATS-friendly"],
    description: "Clear and calm layout with space for licenses, certifications and clinical skills.",
    resume: {
      name: "Neha Joshi, RN",
      title: "Registered Nurse | ICU and Emergency Care",
      contact: ["neha.joshi@email.com", "+91 98222 33445", "Pune, India"],
      summary:
        "Registered nurse with 6 years of experience in intensive and emergency care. Calm under pressure, careful with documentation and focused on patient safety.",
      skills: [
        ["Clinical", "Patient assessment, IV therapy, medication administration, wound care, ventilator care"],
        ["Systems", "Electronic health records, infection control protocols, BLS and ACLS"],
      ],
      experience: [
        {
          role: "Staff Nurse, ICU",
          company: "Greenfield Hospital",
          years: "2021 to Present",
          points: [
            "Care for 4 to 6 critical patients per shift with a 12-bed ICU team.",
            "Trained 8 new nurses on ventilator and central line protocols.",
            "Helped lower hospital-acquired infections on the unit by 15% through hand-hygiene audits.",
          ],
        },
        {
          role: "Staff Nurse",
          company: "Care Plus Clinic",
          years: "2018 to 2021",
          points: ["Managed emergency triage for 60+ patients a day and kept accurate records."],
        },
      ],
      education: [["B.Sc., Nursing", "College of Nursing", "2014 to 2018"]],
      extras: {
        title: "Licenses and Certifications",
        items: ["State Nursing Council Registration No. [your number]", "BLS and ACLS certified"],
      },
    },
  },
  {
    id: "commerce-graduate",
    name: "Graduate Green",
    role: "Commerce graduate, fresher",
    layout: "student",
    accent: "#047857",
    tags: ["Fresher", "Business", "ATS-friendly"],
    description: "A fresh-graduate layout with room for an internship, academic project and activities.",
    resume: {
      name: "Tanvi Desai",
      title: "B.Com (Hons) Graduate",
      contact: ["tanvi.desai@email.com", "+91 98765 00991", "Ahmedabad, India", "linkedin.com/in/tanvidesai"],
      summary: "",
      skills: [
        ["Accounting", "Tally Prime, GST basics, bookkeeping, financial statements"],
        ["Office", "Advanced Excel, PowerPoint, Word"],
        ["Strengths", "Communication, teamwork, time management"],
      ],
      experience: [
        {
          role: "Accounts Intern",
          company: "Sharma & Associates",
          years: "May to Jul 2025",
          points: [
            "Entered 300+ invoices in Tally with 99% accuracy.",
            "Prepared monthly bank reconciliation statements.",
          ],
        },
      ],
      projects: [
        {
          name: "Financial Analysis of a Listed Company",
          stack: "Excel, annual reports",
          points: ["Studied 3 years of ratios and presented the findings to a class of 60."],
        },
      ],
      education: [
        ["B.Com (Hons)", "City Commerce College", "2022 to 2025"],
        ["Class 12, Commerce", "Your School Name", "2022"],
      ],
      extras: { title: "Activities", items: ["Treasurer, college commerce society", "NSS volunteer, 2 years"] },
    },
  },
  {
    id: "classic-teacher",
    name: "Classic Education",
    role: "School Teacher, 10 years",
    layout: "classic",
    accent: "#7f1d1d",
    tags: ["Experienced", "Education", "ATS-friendly"],
    description: "A formal layout with a warm accent, suited to teachers, trainers and academic roles.",
    resume: {
      name: "Kavita Iyer",
      title: "Primary School Teacher",
      contact: ["kavita.iyer@email.com", "+91 98450 77889", "Kochi, India"],
      summary:
        "Primary teacher with 10 years of experience building a warm, structured classroom. Skilled in lesson planning, parent communication and supporting learners of different levels.",
      skills: [
        ["Teaching", "Lesson planning, classroom management, differentiated instruction, assessment"],
        ["Tools", "Google Classroom, smart board, MS Office"],
      ],
      experience: [
        {
          role: "Primary Teacher, Grades 3 to 5",
          company: "Sunrise Public School",
          years: "2017 to Present",
          points: [
            "Teach English and EVS to 35 students per class with a 96% pass rate.",
            "Started a weekly reading club that raised library borrowing by 45%.",
            "Hold termly parent meetings and share progress reports for every child.",
          ],
        },
        {
          role: "Assistant Teacher",
          company: "Little Steps School",
          years: "2014 to 2017",
          points: ["Supported 2 classes and prepared worksheets and activity plans."],
        },
      ],
      education: [
        ["B.Ed.", "State Teachers College", "2013 to 2014"],
        ["B.A., English", "Women's College", "2010 to 2013"],
      ],
      extras: { title: "Certifications", items: ["CTET qualified", "Child safety and first-aid training"] },
    },
  },
];

import { MORE_TEMPLATES } from "./moreTemplates.js";

export const TEMPLATES = [...BASE_TEMPLATES, ...MORE_TEMPLATES];

export const FILTERS = [
  "All",
  "ATS-friendly",
  "Fresher",
  "Experienced",
  "Tech",
  "Business",
  "Creative",
  "Engineering",
  "Healthcare",
  "Education",
];
