import { WorkExperienceData } from "@components/components/workExperienceAccordion";

export const workExperiences: WorkExperienceData[] = [
  {
    title: "Software Engineering Lead",
    company: "Uptime.com",
    companyLogo: "/uptime-logo.svg",
    companyUrl: "https://uptime.com/",
    startYear: 2023,
    endYear: 2026,
    description:
      "Led the Core Application team, a distributed team of 4–6 engineers, setting technical direction and later taking on engineering management responsibilities across the department. Migrated the frontend from Django templates to React and designed a zero-knowledge secrets vault microservice.",
    technologies: [
      "logos:typescript-icon",
      "logos:react",
      "logos:python",
      "devicon-plain:django-wordmark",
      "logos:graphql",
      "logos:postgresql",
      "logos:aws-dynamodb",
      "logos:aws-lambda",
    ],
  },
  {
    title: "Software Engineering Team Lead",
    company: "Milk Moovement",
    companyLogo: "/milk-moovement-logo.png",
    companyUrl: "https://www.milkmoovement.com/",
    startYear: 2021,
    endYear: 2023,
    description:
      "Led Pay, Pooling, Equity, and Taxes Teams which managed equity dividends/retains, handled tax returns, and processed over $10B in payments a year.",
    technologies: [
      "logos:typescript-icon",
      "logos:react",
      "logos:material-ui",
      "simple-icons:express",
      "vscode-icons:file-type-mongo",
      "logos:serverless",
      "logos:aws-dynamodb",
    ],
  },
  {
    title: "VP, Engineering and Product",
    company: "totaliQ",
    companyLogo: "/totaliq-logo.png",
    companyUrl: "https://technl.ca/2021/09/27/totaliq/",
    startYear: 2019,
    endYear: 2021,
    description:
      "Led the engineering and product development of an expertise management and project planning platform for engineering organizations of 1,000+ people.",
    technologies: [
      "logos:typescript-icon",
      "logos:react",
      "logos:serverless",
      "logos:aws-dynamodb",
      "logos:aws-lambda",
      "logos:elasticsearch",
    ],
  },
  {
    title: "Development Team Lead",
    company: "Colab Software",
    companyLogo: "/colab-logo.png",
    companyUrl: "https://colabsoftware.com/",
    startYear: 2018,
    endYear: 2019,
    description:
      "Led the engineering team to develop a design collaboration and review platform for large engineering design teams.",
    technologies: [
      "logos:python",
      "devicon:flask",
      "logos:postgresql",
      "logos:javascript",
      "logos:react",
    ],
  },
  {
    title: "Software Engineer",
    company: "Verafin",
    companyLogo: "/verafin-logo.png",
    companyUrl: "https://verafin.com/",
    startYear: 2017,
    endYear: 2018,
    description:
      "Developed fraud detection experiments and implemented fraud detection analytics.",
    technologies: ["logos:java", "logos:python", "logos:postgresql"],
  },
  {
    title: "DevOps Lead",
    company: "Nocland",
    companyLogo: "/nocland-logo.png",
    companyUrl: "https://www.nocland.com/",
    startYear: 2015,
    endYear: 2017,
    description:
      "Led a team to develop, support, and deploy a SaaS network operations product that monitors networks of thousands of devices in large-scale networks such as hospitals and major cities.",
    technologies: [
      "logos:javascript",
      "logos:java",
      "logos:python",
      "vscode-icons:file-type-ansible",
      "skill-icons:aws-dark",
      "logos:react",
    ],
  },
];
