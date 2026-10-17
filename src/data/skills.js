export const primaryLanguageHighlight = {
  name: 'Python',
  role: 'Primary Language & Core Identity',
  description: 'The foundation connecting AI/ML specialization with backend engineering, algorithmic problem-solving (DSA), data science, and intelligent automation.',
  tags: ['AI / ML Modeling', 'FastAPI Backends', 'Data Structures & Algorithms', 'Generative AI & LLMs', 'Data Engineering']
};

export const supportingLanguages = [
  { name: 'Java', focus: 'Object-Oriented Programming, enterprise patterns, concurrency, and backend systems' },
  { name: 'C++', focus: 'Programming fundamentals, memory concepts, and algorithmic problem-solving' },
  { name: 'JavaScript', focus: 'Modern web development, Single Page Applications, and frontend-backend integration' },
  { name: 'SQL', focus: 'Relational querying, complex joins, aggregations, subqueries, and data manipulation' },
];

export const skillCategories = [
  {
    id: 'prog-languages',
    categoryCode: 'A',
    title: 'Programming Languages',
    lucideIcon: 'Code2',
    description: 'Python as primary language, supported by strong object-oriented and algorithmic languages.',
    skills: [
      'Python (Primary)',
      'Java',
      'C++',
      'JavaScript',
      'SQL'
    ]
  },
  {
    id: 'backend-eng',
    categoryCode: 'B',
    title: 'Python Development & Backend Engineering',
    lucideIcon: 'Server',
    description: 'Building robust, asynchronous server architectures and APIs designed to serve production AI models.',
    skills: [
      'FastAPI (Primary)',
      'REST API Design',
      'Request & Response Validation',
      'JWT Authentication & Authorization',
      'Middleware & CORS',
      'Asynchronous Programming (AsyncIO)',
      'Error Handling & Logging',
      'Uvicorn ASGI Server',
      'Docker Fundamentals',
      'Node.js & Flask Familiarity'
    ]
  },
  {
    id: 'ai-ml',
    categoryCode: 'C',
    title: 'Artificial Intelligence & Machine Learning',
    lucideIcon: 'Brain',
    description: 'Developing, training, evaluating, and fine-tuning classical and deep neural architectures.',
    skills: [
      'Supervised & Unsupervised Learning',
      'Linear & Logistic Regression',
      'Decision Trees & Random Forests',
      'Support Vector Machines (SVM)',
      'K-Nearest Neighbors & Naive Bayes',
      'Gradient Boosting & XGBoost',
      'Feature Engineering & Data Preprocessing',
      'Hyperparameter Tuning & Cross-Validation',
      'Artificial Neural Networks (ANN)',
      'Convolutional Neural Networks (CNN)',
      'Recurrent Neural Networks (RNN)',
      'Scikit-learn, TensorFlow & PyTorch'
    ]
  },
  {
    id: 'gen-ai-llm',
    categoryCode: 'D',
    title: 'Generative AI & Large Language Models',
    lucideIcon: 'Sparkles',
    description: 'Architecting retrieval-augmented generation (RAG), embeddings pipelines, and autonomous AI agents.',
    skills: [
      'Large Language Models (LLMs)',
      'Transformer Architectures',
      'Prompt Engineering & Optimization',
      'Embeddings & Vector Search',
      'Retrieval-Augmented Generation (RAG)',
      'Semantic Search & Document Ingestion',
      'Autonomous AI Agents & Tool Calling',
      'Context Management & Hallucination Reduction',
      'LangChain & LangGraph',
      'FAISS & Sentence Transformers',
      'Hugging Face Ecosystem'
    ]
  },
  {
    id: 'data-analytics',
    categoryCode: 'E',
    title: 'Data Analysis & Data Science',
    lucideIcon: 'LineChart',
    description: 'Transforming unstructured data into insights through statistical analysis and visualization.',
    skills: [
      'Exploratory Data Analysis (EDA)',
      'Data Cleaning & Transformation',
      'Missing-Value Imputation',
      'Statistical Analysis & Probability',
      'Hypothesis Testing & Correlation',
      'Time-Series Analysis',
      'Pandas & NumPy',
      'Matplotlib & Seaborn'
    ]
  },
  {
    id: 'dsa',
    categoryCode: 'F',
    title: 'Data Structures & Algorithms (100+ Solved)',
    lucideIcon: 'Binary',
    description: 'Consistent algorithmic problem-solving with focus on optimal time and space complexity in Python.',
    skills: [
      'Arrays & Strings',
      'Linked Lists',
      'Stacks & Queues',
      'Hash Tables & Maps',
      'Binary Trees & BSTs',
      'Heaps & Priority Queues',
      'Graph Algorithms (BFS/DFS)',
      'Dynamic Programming',
      'Two Pointers & Sliding Window',
      'Binary Search & Recursion',
      'Time & Space Complexity Analysis'
    ]
  },
  {
    id: 'databases',
    categoryCode: 'G',
    title: 'Database Technologies',
    lucideIcon: 'Database',
    description: 'Relational and document-oriented database design, queries, and integration with backend APIs.',
    skills: [
      'MySQL (Relational)',
      'MongoDB Atlas (NoSQL)',
      'Relational Schema Concepts',
      'SQL Joins & Aggregations',
      'Subqueries & Indexing Fundamentals',
      'Transactions & Database Normalization',
      'Document Data Modeling',
      'FastAPI Database Integration'
    ]
  },
  {
    id: 'core-cs',
    categoryCode: 'H',
    title: 'Core Computer Science Foundations',
    lucideIcon: 'Cpu',
    description: 'Foundational academic and engineering principles vital for scalable software design.',
    skills: [
      'Object-Oriented Programming (OOP)',
      'SOLID Design Principles',
      'Operating Systems & Concurrency',
      'Database Management Systems (DBMS)',
      'Computer Networks & Protocols',
      'Software Engineering Lifecycle',
      'API & System Design Fundamentals',
      'Git & Version Control Workflows'
    ]
  },
  {
    id: 'cloud-mlops',
    categoryCode: 'I',
    title: 'Cloud, Deployment & MLOps',
    lucideIcon: 'Cloud',
    description: 'Bridging model development and production with containerization and cloud infrastructure.',
    skills: [
      'Docker Containerization',
      'Cloud Computing & AWS Fundamentals',
      'Model Serving & API Deployment',
      'CI/CD Pipeline Fundamentals',
      'Application Logging & Monitoring',
      'Experiment Tracking & Versioning',
      'Vercel & Render Deployment',
      'Scalable Backend Architecture'
    ]
  }
];
