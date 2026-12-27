export const personalInfo = {
    name: "Ruchira Jayamaha",
    role: "Financial Mathematics & Industrial Statistics Undergraduate",
    tagline: "Applying financial mathematics, stochastic processes, and statistical inference to analytics and machine learning.",
    email: "ruchiralakshithainfo@gmail.com",
    github: "https://github.com/ruchirajayamaha",
    linkedin: "https://www.linkedin.com/in/ruchira-jayamaha",
    website: "https://ruchirajayamaha.me",
    location: "Sri Lanka",
    status: "Open to Data Science, AI/ML, BI & Quant Finance Roles"
};

// Home "About me" section. Each principle points to a project on this site that shows it.
export const aboutContent = {
    heading: "Turning uncertain data into clear decisions",
    paragraphs: [
        "I build statistical and machine learning models for problems where a wrong answer is costly: currency risk, investment portfolios and food import policy. For me, a good model is not the most complex one. It is the one whose answer can be trusted.",
        "I work through the whole problem: framing the question, preparing the data, testing the model, and presenting the result in a dashboard or report that people can use.",
        "I'm looking for a role in data science, AI/ML, business intelligence or quantitative finance."
    ],
    principles: [
        {
            id: "benchmark",
            title: "Benchmark before complexity",
            detail: "In my potato production study, a same-month average had the lowest error of the four main models, so that is the result I reported."
        },
        {
            id: "evidence",
            title: "Validate on unseen data",
            detail: "The Quant Research Suite tests its risk forecasts on up to 4,376 days, using only the information available before each one."
        },
        {
            id: "explain",
            title: "Communicate results clearly",
            detail: "I present portfolio analysis in an interactive Power BI report, and currency risk in a web dashboard with a 20-page report."
        }
    ]
};

export const coreTools = ["Python", "R", "SQL", "Power BI", "Excel", "MATLAB"];

// Every entry comes from coursework, a certificate, self-study or project work.
export const skillsData = [
    {
        id: "statistics",
        category: "Statistics & Probability",
        summary: "Collecting data well, testing ideas and measuring uncertainty.",
        skills: [
            "Probability Distributions",
            "Statistical Inference & Hypothesis Testing",
            "Regression Analysis",
            "Bayesian Inference",
            "Multivariate Analysis",
            "Categorical Data Analysis",
            "Design of Experiments",
            "Sampling & Survey Design",
            "Non-Parametric Methods",
            "Survival Analysis",
            "Statistical Quality Control"
        ]
    },
    {
        id: "finance",
        category: "Quantitative Finance & Risk",
        summary: "Modeling returns, volatility and the size of possible losses.",
        skills: [
            "Financial Mathematics",
            "Financial Time Series (ARIMA, SARIMA)",
            "Volatility Modeling (GARCH)",
            "Value at Risk & Expected Shortfall",
            "Portfolio Analysis & Backtesting",
            "Life & Non-Life Insurance",
            "Credibility Theory",
            "Financial Management",
            "Mathematical Economics"
        ]
    },
    {
        id: "machine-learning",
        category: "Machine Learning",
        summary: "Building, checking and explaining predictive models.",
        skills: [
            "Regression & Classification",
            "Decision Trees & Ensembles",
            "Gradient Boosting (XGBoost, LightGBM)",
            "Clustering & Anomaly Detection",
            "Class Imbalance (SMOTE-Tomek)",
            "Cross-Validation & Model Evaluation",
            "Explainable AI (SHAP)"
        ]
    },
    {
        id: "deep-learning",
        category: "Deep Learning & NLP",
        summary: "Neural networks for tabular, image, sequence and text data.",
        skills: [
            "Artificial Neural Networks (ANN)",
            "Convolutional Neural Networks (CNN)",
            "Recurrent Neural Networks (RNN)",
            "Natural Language Processing (NLP)",
            "PyTorch"
        ]
    },
    {
        id: "programming",
        category: "Programming & Tools",
        summary: "Writing clear analysis code that others can run again.",
        skills: [
            "Python (pandas, NumPy, SciPy)",
            "scikit-learn & statsmodels",
            "R & ggplot2",
            "MATLAB",
            "Git & GitHub",
            "Jupyter & VS Code",
            "LaTeX"
        ]
    },
    {
        id: "databases",
        category: "Databases & Cloud",
        summary: "Storing and querying relational, document, key-value and graph data.",
        skills: [
            "SQL (CTEs, Window Functions)",
            "MySQL",
            "MongoDB",
            "Redis",
            "Neo4j",
            "DuckDB",
            "Database Design",
            "Cloud Computing Fundamentals"
        ]
    },
    {
        id: "visualization",
        category: "Business Intelligence & Visualization",
        summary: "Turning results into reports that people can act on.",
        skills: [
            "Power BI",
            "Power Query",
            "DAX & Time Intelligence",
            "Star-Schema Data Modeling",
            "Dashboard Design",
            "Microsoft Excel",
            "Plotly",
            "Matplotlib & Seaborn"
        ]
    },
    {
        id: "mathematics",
        category: "Mathematics & Optimization",
        summary: "The theory behind the models, and finding the best decision.",
        skills: [
            "Calculus",
            "Linear Algebra",
            "Numerical Analysis",
            "Stochastic Processes",
            "Operational Research",
            "Linear Programming (Simplex)",
            "Nonlinear Programming",
            "Goal Programming",
            "Decision Theory"
        ]
    }
];

export const educationData = [
    {
        id: 1,
        institution: "University of Ruhuna, Sri Lanka",
        degree: "B.Sc. (Hons) in Financial Mathematics and Industrial Statistics",
        period: "Undergraduate (Final Year)",
        focus: "Specialized training in financial mathematics, stochastic processes, econometric modeling, industrial statistics, and mathematical optimization.",
        code: "UoR",
        badgeColor: "indigo",
        logo: `${import.meta.env.BASE_URL}ruhuna-logo.webp`
    },
    {
        id: 2,
        institution: "National Institute of Business Management (NIBM)",
        degree: "Advanced Diploma in Data Science",
        period: "Completed",
        results: ["GPA 3.88 / 4.00", "Distinction"],
        focus: "Programming in Python and R, statistics, linear algebra and calculus, SQL and NoSQL databases, cloud computing, machine learning, and a data science research project.",
        code: "NIBM",
        badgeColor: "emerald",
        logo: `${import.meta.env.BASE_URL}nibm-logo.webp`
    },
    {
        id: 3,
        institution: "Bandaranayake College, Gampaha",
        degree: "G.C.E. Advanced Level — Physical Science Stream",
        period: "Secondary Education",
        focus: "Advanced mathematics, physics, and chemistry foundational education.",
        code: "BCG",
        badgeColor: "amber",
        logo: `${import.meta.env.BASE_URL}bcg-logo.webp`
    }
];

export const certificationsData = [
    {
        id: 1,
        brand: "deeplearning",
        title: "Machine Learning Specialization",
        issuer: "Stanford Online & DeepLearning.AI",
        platform: "Coursera",
        status: "Verified Specialization",
        date: "Dec 2026",
        period: "3-Course Specialization",
        credentialId: "64O9LQAMOJE4",
        credentialUrl: "https://coursera.org/verify/specialization/64O9LQAMOJE4",
        verifyLabel: "Verify on Coursera",
        pdfUrl: `${import.meta.env.BASE_URL}certificates/stanford-deeplearning-ml-specialization.pdf`,
        thumb1x: `${import.meta.env.BASE_URL}certificates/stanford-ml-thumb-1x.webp`,
        thumb2x: `${import.meta.env.BASE_URL}certificates/stanford-ml-thumb-2x.webp`,
        previewImage: `${import.meta.env.BASE_URL}certificates/stanford-ml-preview.webp`,
        summary: "Authorized by Stanford Online and DeepLearning.AI and offered through Coursera. Completed the 3-course specialization covering supervised regression and classification, neural networks and tree ensembles, model diagnostics, unsupervised clustering, anomaly detection, recommender systems, and reinforcement learning.",
        skills: [
            "Supervised Learning",
            "Neural Networks (TensorFlow)",
            "Decision Trees & Ensembles",
            "Clustering & Anomaly Detection",
            "Recommender Systems",
            "Reinforcement Learning"
        ],
        courses: [
            "Supervised Machine Learning: Regression and Classification",
            "Advanced Learning Algorithms",
            "Unsupervised Learning, Recommenders, Reinforcement Learning"
        ]
    },
    {
        id: 2,
        brand: "microsoft",
        title: "Microsoft Power BI Data Analyst Professional Certificate",
        issuer: "Microsoft",
        platform: "Coursera",
        status: "Verified Professional Certificate",
        date: "Dec 2026",
        period: "8-Course Program",
        credentialId: "K5ZONXPQP2IU",
        credentialUrl: "https://coursera.org/verify/professional-cert/K5ZONXPQP2IU",
        verifyLabel: "Verify on Coursera",
        pdfUrl: `${import.meta.env.BASE_URL}certificates/microsoft-power-bi-professional-certificate.pdf`,
        thumb1x: `${import.meta.env.BASE_URL}certificates/microsoft-power-bi-thumb-1x.webp`,
        thumb2x: `${import.meta.env.BASE_URL}certificates/microsoft-power-bi-thumb-2x.webp`,
        previewImage: `${import.meta.env.BASE_URL}certificates/microsoft-power-bi-preview.webp`,
        summary: "Authorized by Microsoft and offered through Coursera. Completed the full 8-course program covering end-to-end business intelligence workflows: Excel data preparation, Power Query ETL pipelines, Star-schema data modeling, DAX measures and time intelligence, executive dashboard storytelling, workspace deployment with a capstone project, and PL-300 exam preparation.",
        skills: [
            "Power BI Desktop & Service",
            "Power Query (ETL)",
            "Star-Schema Data Modeling",
            "DAX & Time Intelligence",
            "Executive Dashboards",
            "PL-300 Aligned"
        ],
        courses: [
            "Preparing Data for Analysis with Microsoft Excel",
            "Harnessing the Power of Data with Power BI",
            "Extract, Transform and Load Data in Power BI",
            "Data Modeling in Power BI",
            "Data Analysis and Visualization with Power BI",
            "Creative Designing in Power BI",
            "Deploy and Maintain Power BI Assets and Capstone project",
            "Microsoft PL-300 Exam Preparation and Practice"
        ]
    }
];

export const localCertificationsData = [
    {
        id: 1,
        brand: "zero2lab",
        title: "Machine Learning — Certificate of Completion",
        issuer: "Zero2Lab",
        platform: "zero2lab.com",
        status: "Verified Certificate",
        date: "Aug 2025",
        credentialId: "Z2L-9039D4E7BA",
        credentialUrl: "https://www.zero2lab.com/certificates/Z2L-9039D4E7BA",
        verifyLabel: "Verify Certificate",
        pdfUrl: `${import.meta.env.BASE_URL}certificates/zero2lab-machine-learning-certificate.pdf`,
        thumb1x: `${import.meta.env.BASE_URL}certificates/zero2lab-ml-thumb-1x.webp`,
        thumb2x: `${import.meta.env.BASE_URL}certificates/zero2lab-ml-thumb-2x.webp`,
        previewImage: `${import.meta.env.BASE_URL}certificates/zero2lab-ml-preview.webp`,
        summary: "Completed practical training demonstrating proficiency in foundational and applied machine learning concepts, predictive modeling workflows, feature engineering, and real-world analytical problem solving.",
        skills: [
            "Machine Learning",
            "Supervised & Unsupervised Learning",
            "Predictive Modeling",
            "Model Evaluation"
        ]
    }
];