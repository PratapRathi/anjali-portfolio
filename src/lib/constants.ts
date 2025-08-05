import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    egonZehnder,
    CES,
    itt,
    carrent,
    jobit,
    tripguide,
    threejs,
} from "@/assets";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "work",
        title: "Work",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Web UI Tester",
        icon: web,
    },
    {
        title: "Mobile App Tester",
        icon: mobile,
    },
    {
        title: "API Tester",
        icon: backend,
    },
    {
        title: "QA Automation Engineer",
        icon: creator,
    },
];

const technologies = [
    {
        name: "HTML 5",
        icon: html,
    },
    {
        name: "CSS 3",
        icon: css,
    },
    {
        name: "JavaScript",
        icon: javascript,
    },
    {
        name: "TypeScript",
        icon: typescript,
    },
    {
        name: "React JS",
        icon: reactjs,
    },
    {
        name: "Redux Toolkit",
        icon: redux,
    },
    {
        name: "Tailwind CSS",
        icon: tailwind,
    },
    {
        name: "Node JS",
        icon: nodejs,
    },
    {
        name: "MongoDB",
        icon: mongodb,
    },
    {
        name: "Three JS",
        icon: threejs,
    },
    {
        name: "git",
        icon: git,
    },
    {
        name: "figma",
        icon: figma,
    },
    {
        name: "docker",
        icon: docker,
    },
];

const experiences = [
    {
        title: "QA Automation",
        company_name: "Customized Energy Solutions",
        icon: CES,
        iconBg: "#fff",
        date: "Aug 2024 - Present",
        points: [
            "Designing and implementing robust automation frameworks using Java, Selenium, TestNG, and Cucumber.",
            "Creating and executing API test cases using REST Assured and Postman to validate backend services.",
            "Integrating test automation with CI/CD pipelines using Jenkins and Azure DevOps for continuous testing.",
            "Utilizing Katalon Studio and TestOps for test management, execution, and reporting.",
        ],
    },
    {
        title: "Automation Tester",
        company_name: "Egon Zehnder",
        icon: egonZehnder,
        iconBg: "#E6DEDD",
        date: "Sep 2022 - Aug 2023",
        points: [
            "Developed and maintained automation test scripts for web and API testing using Selenium WebDriver, TestNG, and REST Assured.",
            "Performed regression and integration testing as part of agile sprints, ensuring high test coverage and stability.",
            "Created detailed test reports and dashboards using TestOps, and monitored execution through Jenkins pipelines.",
            "Involved in performance testing using JMeter to validate application scalability and reliability.",
            "Collaborated with cross-functional teams through Jira for task tracking and defect lifecycle management.",
        ],
    },
    {
        title: "Automation Tester",
        company_name: "In Time Tec",
        icon: itt,
        iconBg: "#000",
        date: "Jun 2021 - Aug 2022",
        points: [
            "Built data-driven and keyword-driven automation frameworks using Java, Selenium, and TestNG.",
            "Automated RESTful API testing scenarios using REST Assured with JSON schema validation.",
            "Executed performance and load tests using Apache JMeter to identify and report bottlenecks.",
            "Maintained test suites in Katalon Studio and configured integrations with TestOps for continuous test execution.",
        ],
    }
];

const testimonials = [
    {
        testimonial:
            "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
        name: "Sara Lee",
        designation: "CFO",
        company: "Acme Co",
        image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
        testimonial:
            "I've never met a web developer who truly cares about their clients' success like Rick does.",
        name: "Chris Brown",
        designation: "COO",
        company: "DEF Corp",
        image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
        testimonial:
            "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
        name: "Lisa Wang",
        designation: "CTO",
        company: "456 Enterprises",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
];

const projects = [
    {
        name: "Car Rent",
        description:
            "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "mongodb",
                color: "green-text-gradient",
            },
            {
                name: "tailwind",
                color: "pink-text-gradient",
            },
        ],
        image: carrent,
        source_code_link: "https://github.com/",
    },
    {
        name: "Job IT",
        description:
            "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "restapi",
                color: "green-text-gradient",
            },
            {
                name: "scss",
                color: "pink-text-gradient",
            },
        ],
        image: jobit,
        source_code_link: "https://github.com/",
    },
    {
        name: "Trip Guide",
        description:
            "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "supabase",
                color: "green-text-gradient",
            },
            {
                name: "css",
                color: "pink-text-gradient",
            },
        ],
        image: tripguide,
        source_code_link: "https://github.com/",
    },
];

export { services, technologies, experiences, testimonials, projects };