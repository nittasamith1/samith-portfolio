export const primaryLanguageHighlight = {
  name: 'Python',
  role: 'Primary Language & Core Identity',
  description:
    'The foundation connecting AI/ML engineering with distributed backend services, automated Pytest suites, data science, and retrieval pipelines.',
  tags: ['AI / ML Modeling', 'FastAPI & Django DRF', 'PyTorch & XGBoost', 'LangGraph & RAG', 'Pytest Automation'],
};

export const supportingLanguages = [
  { name: 'Java', focus: 'Object-Oriented Design, multithreading concurrency engines, and 295+ LeetCode DSA solutions' },
  { name: 'C++', focus: 'Data structures, algorithmic complexity optimization, and competitive problem-solving' },
  { name: 'C', focus: 'Low-level programming fundamentals, pointers, memory layout, and operating systems concepts' },
];

export const skillCategories = [
  {
    id: 'prog-languages',
    categoryCode: 'A',
    title: 'Programming Languages',
    lucideIcon: 'Code2',
    description: 'Core programming languages used across backend engineering, ML pipelines, and DSA.',
    skills: [
      'Python (Primary)',
      'Java',
      'C++',
      'C'
    ]
  },
  {
    id: 'backend-eng',
    categoryCode: 'B',
    title: 'Backend Systems & Model Serving',
    lucideIcon: 'Server',
    description: 'Building fault-tolerant, asynchronous REST APIs and concurrency-safe backends designed for ML serving.',
    skills: [
      'FastAPI (Primary)',
      'Django & Django REST Framework',
      'RESTful APIs',
      'Pydantic v2 Schema Validation',
      'Asynchronous I/O (AsyncIO)',
      'JWT & SimpleJWT Token Rotation',
      'Fault Tolerance & Guardrails',
      'Multi-Tier Architecture'
    ]
  },
  {
    id: 'ai-ml',
    categoryCode: 'C',
    title: 'Machine Learning & Deep Learning',
    lucideIcon: 'Brain',
    description: 'Developing, benchmarking, and serving computer vision and tabular ML inference pipelines.',
    skills: [
      'PyTorch',
      'Scikit-learn',
      'XGBoost',
      'Computer Vision',
      'Random Forest & Isolation Forest',
      'Logistic Regression & SVM',
      'Decision Trees & SMOTE',
      'Feature Engineering & Model Evaluation',
      'NumPy & Pandas'
    ]
  },
  {
    id: 'gen-ai-llm',
    categoryCode: 'D',
    title: 'Generative AI & Explainability',
    lucideIcon: 'Sparkles',
    description: 'Architecting stateful LangGraph workflows, pgvector RAG pipelines, and visual/feature explainability.',
    skills: [
      'Large Language Models (LLMs)',
      'LangGraph (StateGraph)',
      'Retrieval-Augmented Generation (RAG)',
      'PostgreSQL pgvector',
      'Gemini API',
      'SHAP (TreeExplainer)',
      'Grad-CAM Visual Explainability'
    ]
  },
  {
    id: 'frontend-web',
    categoryCode: 'E',
    title: 'Frontend Web Technologies',
    lucideIcon: 'Code2',
    description: 'Clean web interfaces connecting users to backend APIs and AI dashboards.',
    skills: [
      'HTML',
      'CSS',
      'React',
      'JavaScript'
    ]
  },
  {
    id: 'databases',
    categoryCode: 'F',
    title: 'Storage, Indexing & Query Systems',
    lucideIcon: 'Database',
    description: 'Relational, concurrency-locked SQL and NoSQL databases integrated with production APIs.',
    skills: [
      'PostgreSQL (SELECT FOR UPDATE & pgvector)',
      'SQL',
      'MySQL',
      'MongoDB',
      'Cloud Firestore',
      'Redis',
      'Database Indexing & Query Optimization',
      'ACID Transactions & Concurrency Control'
    ]
  },
  {
    id: 'dsa',
    categoryCode: 'G',
    title: 'Data Structures & Algorithms (295+ Solved)',
    lucideIcon: 'Binary',
    description: '295 LeetCode solved (80-day best streak) plus 5-star HackerRank badges in Python, SQL, and Problem Solving.',
    skills: [
      'Arrays, Strings & Matrix',
      'Hash Tables & Two Pointers',
      'Sliding Window & Binary Search',
      'Linked Lists, Stacks & Queues',
      'Trees, Tries & Segment Trees',
      'Heaps & Priority Queues',
      'Graph Algorithms (BFS/DFS)',
      'Dynamic Programming & Greedy'
    ]
  },
  {
    id: 'core-cs',
    categoryCode: 'H',
    title: 'Core Computer Science Foundations',
    lucideIcon: 'Cpu',
    description: 'Academic and engineering foundations from B.Tech CSE (AIML) coursework.',
    skills: [
      'Data Structures & Algorithms',
      'Complexity Analysis',
      'Object-Oriented Design (OOD)',
      'Operating Systems',
      'Database Management Systems (DBMS)',
      'Computer Networks',
      'Natural Language Processing (NLP)'
    ]
  },
  {
    id: 'cloud-testing',
    categoryCode: 'I',
    title: 'DevOps, Testing & ML Runtime',
    lucideIcon: 'Cloud',
    description: 'Containerization, automated verification, and reliable backend/ML delivery.',
    skills: [
      'Docker',
      'Pytest (Unit & Integration Suites)',
      'Git & GitHub',
      'Firebase',
      'Postman',
      'SQLAlchemy',
      'Render & Vercel'
    ]
  }
];
