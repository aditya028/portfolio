export const personalInfo = {
    name: "Aditya Nandan",
    title: "Backend & Fullstack Developer",
    email: "aditya28nandan@gmail.com",
    phone: "+91 7543805688",
    links: {
        linkedin: "https://linkedin.com/in/aditya28nandan/",
        github: "https://github.com/aditya028",
    },
    about: "Architecting and implementing real-time data synchronization systems and scalable backend solutions. Experienced in building automated pricing management systems and high-performance trading applications.",
};

export const skills = {
    backend: [
        "Redis",
        "Postgres",
        "Docker",
        "AWS (EC2, SQS, S3, Cloudwatch)",
        "Kafka",
        "Golang",
        "SQL",
        "C++",
    ],
    frontend: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "Redux",
    ],
    libraries: [
        "Node.js",
        "Express.js",
        "Go-chi",
        "Gorm",
    ],
    coursework: [
        "DBMS",
        "Data Structures",
        "Operating Systems",
        "Algorithms",
        "Computer Networks",
        "OOP",
    ],
};

export const experience = [
    {
        company: "Omniful",
        role: "Backend Developer",
        date: "Dec 2024 – Present",
        location: "Gurgaon, India",
        description: [
            "Architected and implemented a real-time data synchronization system using Kafka event streaming, enabling seamless customer data propagation across multiple microservices.",
            "Built an automated pricing management system with AWS SQS and S3, allowing business teams to update pricing via spreadsheets. Integrated Pusher for real-time notifications.",
            "Introduced automated PR labeling and test execution workflows in GitHub Actions to enforce branch policies and ensure test coverage.",
        ],
    },
    {
        company: "Factly",
        role: "Fullstack Developer",
        date: "Jan 2023 – Aug 2024",
        location: "Hyderabad, India",
        description: [
            "Implemented a dual database architecture (Postgresql and Meilisearch) for persistence and faster querying.",
            "Integrated Razorpay and Stripe for national & international payment services in Go.",
            "Migrated the data portal from CSR to SSR in NextJS v13, improving Lighthouse metrics and SEO.",
            "Implemented caching strategies and database indexing to enhance peak server API performance.",
            "Achieved >90% code coverage by crafting unit test cases for various Go services.",
        ],
    },
];

export const projects = [
    {
        name: "onlineJudge",
        tech: ["Golang", "Next.js", "MongoDB", "TailwindCSS"],
        description: "Developed an interactive DSA problem-solving platform. Implemented a scalable backend in Golang with a messaging queue for request handling, deployed on AWS EC2 using Docker.",
        link: "https://github.com/aditya028/onlineJudge",
    },
    {
        name: "crypto-exchange",
        tech: ["Golang", "Echo", "Matching-algorithm"],
        description: "Developed a high-performance trading application for market and limit orders. Engineered an efficient matching engine algorithm to optimize price discovery and execution.",
        link: "https://github.com/aditya028/go-crypto-exchange",
    },
];

export const education = {
    institution: "Gaya College of Engineering",
    degree: "B.Tech in Computer Science",
    date: "Aug 2019 – Jun 2023",
    cgpa: "8.0",
};

export const achievements = [
    "AIR-676 in ACM-ICPC Amritapuri Regionals.",
    "AIR-1377 out of 25k+ participants in a LeetCode challenge.",
    "Solved 400+ DSA questions across LeetCode, GFG, and other platforms.",
];
