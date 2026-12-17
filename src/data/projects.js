// Categorized engineering projects synced strictly with verified GitHub repositories & resumes
export const featuredProjects = [
  {
    id: 'geomind-ai',
    index: '01',
    shortTitle: 'GeoMind AI',
    title: 'GeoMind AI — Urban Traffic Forecasting & AI Assistant',
    category: 'AI Systems & FastAPI Backend',
    type: 'production',
    summary:
      'Predicts city highway traffic in under 2 ms from weather and calendar signals alone — no live road sensors needed.',
    impact:
      'Trained on 48,000+ hourly records (R² = 0.9570) with explainable SHAP drivers and a LangGraph assistant.',
    description:
      'An urban traffic forecasting and decision-support service built with FastAPI and XGBoost. Predicts traffic volume strictly from weather and time patterns, explains every forecast using SHAP, and answers plain-English traffic questions through a grounded LangGraph + Gemini workflow.',
    metricBadge: 'R² 0.9570 · < 2ms Latency',
    stackLabel: 'Python · FastAPI · XGBoost',
    problem:
      'Traffic agencies rely on expensive physical road sensors that frequently go offline, and generic AI chatbots often invent unreliable traffic numbers.',
    architecture:
      'Built a 53-feature weather and time pipeline feeding an XGBoost model, wrapped in a 13+ endpoint FastAPI + Pydantic v2 service with SHAP explanations, LangGraph routing, Cloud Firestore logs, and Docker.',
    metrics:
      '0.9570 Test R² across 48,000+ records • < 2 ms prediction latency • Validated with 57 Pytest unit and integration tests',
    tags: ['Python', 'FastAPI', 'Pydantic', 'XGBoost', 'SHAP', 'LangGraph', 'Firebase', 'Docker', 'Pytest'],
    github: 'https://github.com/nittasamith1/geomind-ai',
    live: 'https://geomind---ai.web.app',
    featured: true,
  },
  {
    id: 'renttogether',
    index: '02',
    shortTitle: 'RentTogether',
    title: 'RentTogether — Concurrency-Safe Campus Rental Platform',
    category: 'Distributed Backend & PostgreSQL',
    type: 'production',
    summary:
      'Peer-to-peer campus equipment rental platform where 50 simultaneous booking requests produce zero double-bookings.',
    impact:
      'Eliminates booking race conditions using PostgreSQL row-level locking (SELECT FOR UPDATE) and atomic transactions.',
    description:
      'A multi-tier campus rental platform built with Django REST Framework, PostgreSQL, and React. Students verify accounts with campus OTP emails, browse gear, and complete safe handovers via QR and OTP state transitions.',
    metricBadge: '0 Double-Bookings · 197 Tests',
    stackLabel: 'Python · Django DRF · PostgreSQL',
    problem:
      'When multiple students try to book the same calculator or lab kit at the exact same second before exams, naive databases create double-bookings.',
    architecture:
      'Used Django REST Framework with PostgreSQL atomic transactions and pessimistic row-level locking (SELECT FOR UPDATE), SimpleJWT token rotation, OTP/QR handover states, React frontend, and Docker.',
    metrics:
      'Tested under 50 concurrent booking threads with 0 double-bookings (1 confirmed, 49 cleanly rejected) • 197 automated tests passing',
    tags: ['Python', 'Django DRF', 'PostgreSQL', 'Docker', 'Pytest', 'React'],
    github: 'https://github.com/nittasamith1/RentTogether',
    live: 'https://renttogether.vercel.app/',
    featured: true,
  },
  {
    id: 'croppulse-ai',
    index: '03',
    shortTitle: 'CropPulse',
    title: 'CropPulse — AI Crop Diagnostics & Retrieval Backend',
    category: 'Computer Vision & pgvector RAG',
    type: 'production',
    summary:
      'Diagnoses plant leaf diseases with visual Grad-CAM heatmaps and answers farmer questions from verified guides.',
    impact:
      'Combines PyTorch MobileNetV2 vision, Random Forest risk scoring (84.3% accuracy), and PostgreSQL pgvector RAG.',
    description:
      'An agricultural intelligence backend powered by FastAPI, PyTorch, and PostgreSQL pgvector. Farmers upload leaf photos for highlighted disease explanations and ask questions answered from embedded agricultural extension guides with safe offline fallback.',
    metricBadge: 'pgvector RAG · 90 Tests',
    stackLabel: 'Python · PyTorch · FastAPI',
    problem:
      'Farmers need clear visual explanations of crop diseases—not just a label—plus reliable advice grounded in real agricultural guides even if external LLM APIs are unavailable.',
    architecture:
      'Built a FastAPI + SQLAlchemy backend running PyTorch MobileNetV2 + Grad-CAM heatmaps, a Random Forest crop risk classifier, and Sentence Transformers + PostgreSQL pgvector (HNSW) + Gemini RAG with deterministic offline fallback.',
    metrics:
      '84.3% Random Forest risk accuracy (1,511 IoT records) • 83.0% NLP intent accuracy • Validated across 90 passing Pytest tests',
    tags: ['Python', 'PyTorch', 'FastAPI', 'PostgreSQL', 'pgvector', 'SQLAlchemy', 'Docker', 'Pytest'],
    github: 'https://github.com/nittasamith1/CropPulse-Agriculture-AI',
    live: 'https://crop-pulse-agriculture-ai.vercel.app',
    featured: true,
  },
];

export const systemsAndAnalyticsProjects = [
  {
    id: 'railpulse-ai',
    index: '04',
    shortTitle: 'RailPulse AI',
    title: 'RailPulse AI — Train Arrival & Delay Predictor',
    category: 'Machine Learning & RAG',
    summary:
      'Predicts next-station train arrival times across 8,989 Indian Railways stations with plain-English delay reasons.',
    impact:
      'Cuts arrival prediction error by 27.2% over official schedules using dual XGBoost models and SHAP.',
    description:
      'A railway operations platform combining two XGBoost models (next-station ETA and delay progression), SHAP explanations showing why a train is delayed, and a grounded assistant for official IRCTC refund rules.',
    metricBadge: '0.9992 R² · 44 Pytest',
    stackLabel: 'Python · FastAPI · XGBoost',
    problem:
      'Static train timetables cannot predict cascading delays along long routes, while standard chatbots risk inventing schedules or refund rules.',
    architecture:
      'FastAPI backend running dual XGBoost models over 8,989 stations & 417,080 stops, SHAP TreeExplainer plain-English drivers, TF-IDF RAG over IRCTC charters, and a React interface.',
    metrics:
      '2.50 min ETA MAE (R² = 0.9992, 27.2% better than timetable) • 2.83 min Delay MAE • 44/44 Pytest tests passing',
    tags: ['Python', 'FastAPI', 'XGBoost', 'SHAP', 'RAG', 'React', 'Pytest'],
    github: 'https://github.com/nittasamith1/RailPulse',
  },
  {
    id: 'credit-card-fraud',
    index: '05',
    shortTitle: 'Credit Card Fraud Detection',
    title: 'Intelligent Credit Card Fraud Detection',
    category: 'Machine Learning · FinTech',
    summary:
      'Spots rare fraudulent card transactions inside heavily imbalanced financial datasets using SMOTE and threshold tuning.',
    impact:
      'Balances high fraud recall with low false alarms on real-world imbalanced transactions.',
    description:
      'An end-to-end machine learning classification pipeline engineered to detect fraudulent credit card activity where legitimate transactions vastly outnumber fraud.',
    metricBadge: 'SMOTE · Precision-Recall',
    stackLabel: 'Python · Scikit-learn',
    problem:
      'Because less than 1% of card transactions are fraudulent, standard classifiers achieve high accuracy simply by missing every fraud case.',
    architecture:
      'Applied exploratory correlation analysis, SMOTE synthetic oversampling, Scikit-learn ensemble classification, and precision-recall threshold optimization.',
    metrics: 'Recall-focused fraud detection • Evaluated via ROC-AUC and confusion matrices',
    tags: ['Python', 'Scikit-learn', 'SMOTE', 'Pandas'],
    github: 'https://github.com/nittasamith1/intelligent-credit-card-fraud-detection',
  },
  {
    id: 'revenue-intelligence',
    index: '06',
    shortTitle: 'Revenue Intelligence',
    title: 'Revenue Intelligence & Forecasting Platform',
    category: 'Data Science & Forecasting',
    summary:
      'Groups customers by buying behavior (RFM) and forecasts future business revenue using ARIMA time-series models.',
    impact:
      'Turns raw transaction logs into clear customer segments and monthly revenue projections.',
    description:
      'A modular Python analytics platform that cleans historical sales data, segments customers by Recency, Frequency, and Monetary value, and forecasts revenue trends.',
    metricBadge: 'ARIMA · RFM Segmentation',
    stackLabel: 'Python · Pandas · ARIMA',
    problem:
      'Raw sales spreadsheets make it hard to spot which customer groups drive repeat revenue or how demand shifts across seasons.',
    architecture:
      'Structured Python ETL pipeline computing RFM scores, product velocity metrics, and stationary ARIMA revenue forecasts with Seaborn charts.',
    metrics: 'Actionable RFM customer cohorts • Multi-step ARIMA revenue forecasts',
    tags: ['Python', 'Pandas', 'ARIMA', 'Seaborn'],
    github: 'https://github.com/nittasamith1/revenue-intelligence-platform',
  },
  {
    id: 'smart-task-scheduler',
    index: '07',
    shortTitle: 'Smart Task Scheduler',
    title: 'Smart Task Scheduler — Java Concurrency Engine',
    category: 'Java & Concurrency',
    summary:
      'Executes priority tasks concurrently in Core Java using thread pools, custom Comparators, and file recovery.',
    impact:
      'Demonstrates thread-safe priority queuing and persistent state across restarts.',
    description:
      'A layered Core Java scheduling engine built to queue tasks by custom priority rules, execute them concurrently with thread pools, and save pending state to disk.',
    metricBadge: 'Multithreading · Core Java',
    stackLabel: 'Java · Thread Pools',
    problem:
      'Background job runners need deterministic priority ordering and safe recovery if the process stops mid-execution.',
    architecture:
      'Clean layered Java design separating domain task models, PriorityQueue + custom Comparator scheduling, multithreaded worker pools, and file persistence.',
    metrics: 'Thread-safe concurrent execution • Durable file-based restart recovery',
    tags: ['Java', 'Multithreading', 'OOP'],
    github: 'https://github.com/nittasamith1/smart-task-scheduler-java',
  },
  {
    id: 'expenses-tracker-pro',
    index: '08',
    shortTitle: 'Expenses Tracker Pro',
    title: 'Expenses Tracker Pro — Clean Python Architecture',
    category: 'Software Design · Python',
    summary:
      'Modular Python expense system engineered with SOLID principles and Singleton, Repository, and Strategy patterns.',
    impact:
      'Showcases clean, maintainable Python code with type hints, custom exceptions, and structured logs.',
    description:
      'A clean-architecture Python project demonstrating how to structure maintainable software with strict separation of storage, business rules, and error handling.',
    metricBadge: 'SOLID · Design Patterns',
    stackLabel: 'Python · Clean Architecture',
    problem:
      'Small utility scripts quickly become fragile when storage logic, validation, and formatting live inside one file.',
    architecture:
      'Implemented Singleton, Repository, and Strategy design patterns, custom exception hierarchies, Python type hints, logging, and JSON persistence.',
    metrics: 'Strict SOLID modularity • Structured logging & transactional JSON writes',
    tags: ['Python', 'SOLID Principles', 'Design Patterns'],
    github: 'https://github.com/nittasamith1/Expenses-Tracker-Pro',
  },
  {
    id: 'predictive-maintenance',
    index: '09',
    shortTitle: 'Predictive Maintenance',
    title: 'Industrial Predictive Maintenance with XGBoost',
    category: 'Machine Learning',
    summary:
      'Predicts industrial machine failures early from sensor readings using mutual-information feature selection.',
    impact:
      'Isolates the strongest telemetry signals to classify equipment failure modes accurately.',
    description:
      'A machine learning pipeline that ranks sensor features by mutual information and trains an XGBoost classifier to detect equipment failures before downtime occurs.',
    metricBadge: 'XGBoost · Feature Selection',
    stackLabel: 'Python · XGBoost',
    problem:
      'Noisy factory sensor streams hide early warning signs of mechanical wear and overheating.',
    architecture:
      'Mutual-information feature selection pipeline paired with cross-validated XGBoost multi-class failure classification.',
    metrics: 'Automated feature ranking • Tuned failure-mode classification',
    tags: ['Python', 'XGBoost', 'Scikit-learn'],
    github: 'https://github.com/nittasamith1/Predictive-Maintenance-using-XGBoost',
  },
  {
    id: 'smart-logistics-analytics',
    index: '10',
    shortTitle: 'Supply Chain Analytics',
    title: 'Smart Logistics Supply Chain Analytics',
    category: 'Data Analytics & SQL',
    summary:
      'Analyzes delivery bottlenecks and shipping costs across routes using Python, SQL, and Power BI.',
    impact:
      'Connects Python data cleaning and SQL queries to an interactive business dashboard.',
    description:
      'An end-to-end logistics analytics project cleaning shipment datasets in Python, querying KPIs in SQL, and visualizing route delays in Power BI.',
    metricBadge: 'Python · SQL · Power BI',
    stackLabel: 'Python · SQL · Power BI',
    problem:
      'Operations teams lacked clear visibility into which routes and carriers caused recurring delivery delays.',
    architecture:
      'Python preprocessing scripts feeding relational SQL aggregations and an interactive Power BI performance dashboard.',
    metrics: 'Clean ETL workflow • SQL KPI reporting & interactive Power BI views',
    tags: ['Python', 'SQL', 'Power BI'],
    github: 'https://github.com/nittasamith1/Smart-Logistics-Supply-Chain-Analytics',
  },
  {
    id: 'leetcode-problems',
    index: '11',
    shortTitle: 'LeetCode DSA Archive',
    title: 'LeetCode Algorithmic Solutions Archive',
    category: 'DSA · Java & SQL',
    summary:
      'Topic-organized archive of 295 solved LeetCode problems across arrays, graphs, dynamic programming, and SQL.',
    impact:
      '295 solved problems (188 Easy · 102 Medium · 5 Hard) with an 80-day best streak across 109 active days.',
    description:
      'A topicwise collection of 295 solved coding and SQL problems in Java and SQL covering Arrays, Hash Tables, Two Pointers, Sliding Window, Trees, Tries, Segment Trees, and Dynamic Programming.',
    metricBadge: '295 Solved · 80-Day Streak',
    stackLabel: 'Java · SQL · Algorithms',
    problem:
      'Keeping algorithmic patterns sharp across data structures and relational SQL queries requires structured daily practice.',
    architecture:
      'Automatically synced topic folders covering 50+ problem categories including graphs, trees, monotonic stacks, and database queries.',
    metrics: '295 Total Solved (188 Easy, 102 Medium, 5 Hard) • 80-day best streak',
    tags: ['Java', 'SQL', 'Algorithms'],
    github: 'https://github.com/nittasamith1/LeetCode_Problems',
  },
];

export const mlResearchProjects = [
  {
    id: 'data-toolkit-scratch',
    index: '12',
    shortTitle: 'Data & ML Toolkit',
    title: 'Data Analysis & ML Toolkit (NumPy From Scratch)',
    category: 'ML Fundamentals',
    summary:
      'Implements matrix math, data cleaning pipelines, and linear regression from scratch using pure NumPy.',
    impact:
      'Builds core machine learning math directly in NumPy without hiding behind high-level wrappers.',
    description:
      'An educational toolkit implementing matrix operations, preprocessing pipelines, and linear regression from first principles in NumPy.',
    metricBadge: 'Pure NumPy · First Principles',
    stackLabel: 'Python · NumPy',
    problem:
      'Relying only on one-line ML library calls hides how matrix algebra and optimization actually behave.',
    architecture:
      'Clean NumPy implementations of matrix operations, cleaning utilities, and regression solvers paired with Matplotlib plots.',
    metrics: 'Built from scratch in NumPy • Verified against standard regression outputs',
    tags: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/nittasamith1/data-analysis-ml-toolkit',
  },
  {
    id: 'logistic-regression-scratch',
    index: '13',
    shortTitle: 'Logistic Regression From Scratch',
    title: 'Logistic Regression From Scratch',
    category: 'ML Fundamentals',
    summary:
      'Builds binary classification, sigmoid activation, and gradient descent purely in NumPy and checks parity with Scikit-learn.',
    impact:
      'Matches Scikit-learn benchmark behavior using hand-written gradient descent updates.',
    description:
      'A binary classifier written from first mathematical principles in NumPy implementing sigmoid probabilities, cross-entropy loss, and gradient descent.',
    metricBadge: 'Gradient Descent · NumPy',
    stackLabel: 'Python · NumPy',
    problem:
      'Understanding gradient convergence and learning-rate behavior requires coding the math directly.',
    architecture:
      'Vectorized NumPy sigmoid pass, binary cross-entropy loss, analytical gradients, and side-by-side comparison with Scikit-learn.',
    metrics: 'Verified parity with Scikit-learn LogisticRegression • Loss curve plots',
    tags: ['Python', 'NumPy', 'Scikit-learn'],
    github: 'https://github.com/nittasamith1/Logistic-Regression-From-Scratch',
  },
  {
    id: 'deep-learning-projects',
    index: '14',
    shortTitle: 'Deep Learning Mini Projects',
    title: 'Deep Learning Mini Projects',
    category: 'Deep Learning',
    summary:
      'Collection of neural network experiments exploring activation functions, backpropagation, and CNN vision tasks.',
    impact:
      'Compares neural architectures and training convergence across structured experiments.',
    description:
      'Hands-on notebooks exploring feedforward neural networks, activation functions, convolutional layers, and training diagnostics.',
    metricBadge: 'ANN · CNN Experiments',
    stackLabel: 'Python · Deep Learning',
    problem:
      'Selecting architectures and activation functions requires observing how different designs converge.',
    architecture:
      'Structured Jupyter notebooks comparing neural network depth, activations, CNN vision layers, and loss curves.',
    metrics: 'Multi-architecture training benchmarks across vision and tabular tasks',
    tags: ['Python', 'Deep Learning', 'Jupyter'],
    github: 'https://github.com/nittasamith1/Deep_Learning_Mini_Projects',
  },
  {
    id: 'breast-cancer-svm',
    index: '15',
    shortTitle: 'Breast Cancer Detection (SVM)',
    title: 'Breast Cancer Detection with Support Vector Machines',
    category: 'Healthcare ML',
    summary:
      'Classifies benign vs. malignant tumors using scaled features, Support Vector Machines, and confusion matrix checks.',
    impact:
      'Applies strict feature scaling and diagnostic evaluation to medical screening data.',
    description:
      'A medical classification notebook distinguishing benign and malignant tumor records with Support Vector Machines and standard scaling.',
    metricBadge: 'SVM · Healthcare ML',
    stackLabel: 'Python · Scikit-learn',
    problem:
      'Medical screening requires careful feature normalization and minimizing false-negative predictions.',
    architecture:
      'StandardScaler preprocessing + kernel SVM tuning evaluated with precision, recall, and confusion matrices.',
    metrics: 'Kernel comparison & scaling pipeline • Clinical precision/recall evaluation',
    tags: ['Python', 'Scikit-learn', 'SVM'],
    github: 'https://github.com/nittasamith1/Breast-Cancer-Prediction-using-Support-Vector-Machine-SVM-',
  },
  {
    id: 'heart-disease-tree',
    index: '16',
    shortTitle: 'Heart Disease Risk (Decision Tree)',
    title: 'Heart Disease Prediction with Decision Trees',
    category: 'Healthcare ML',
    summary:
      'Predicts cardiovascular risk using interpretable, depth-pruned Decision Trees and Seaborn correlation analysis.',
    impact:
      'Exposes transparent feature importance and clear clinical decision rules.',
    description:
      'A clinical machine learning study predicting cardiovascular risk while keeping every decision split easy to inspect and explain.',
    metricBadge: 'Decision Trees · EDA',
    stackLabel: 'Python · Scikit-learn',
    problem:
      'Healthcare predictions are far more useful when doctors can see which patient metrics drove the score.',
    architecture:
      'Seaborn correlation EDA paired with depth-pruned Decision Tree training to avoid overfitting.',
    metrics: 'Transparent risk splits • Depth pruning & feature-importance ranking',
    tags: ['Python', 'Scikit-learn', 'Seaborn'],
    github: 'https://github.com/nittasamith1/heart-disease-prediction-decision-tree',
  },
];

// Unified list preserving Top 3 Resume Projects first
export const allProjects = [
  ...featuredProjects,
  ...systemsAndAnalyticsProjects,
  ...mlResearchProjects,
];
