// Data Science with Machine Learning & Artificial Intelligence: Summer 2027 curriculum.
// Source: the 2027 course outline provided by LinuxWorld (12 modules, 6 minor projects,
// 1 major project). Used by projectPagesData.ts. Topics ending with ":" are sub-headings.

import type { CareerExplorerData } from "./careerExplorerTypes";

export const DS_TAGLINE = "From Data Analysis to Building Intelligent AI Systems";

export const DS_INTRO =
  "An industry-oriented training program designed to take you from Python programming and data analysis to developing machine learning models, deep learning architectures, computer vision applications, NLP solutions and intelligent decision-making systems using reinforcement learning.";

// "Technologies & Tools You Will Learn"
export const DS_TECH = [
  "Python",
  "NumPy",
  "Pandas",
  "Matplotlib",
  "Seaborn",
  "Scikit-learn",
  "TensorFlow",
  "Keras",
  "OpenCV",
  "NLTK",
  "Jupyter Notebook",
  "Gymnasium",
];

// [title, topics, learning outcome, tag]
export const DS_MODULES: [string, string[], string, string][] = [
  [
    "Exploring the World of Data Science & AI",
    [
      "Introduction to Data Science, Machine Learning and Artificial Intelligence",
      "Understanding the relationship between AI, ML and Deep Learning",
      "Applications of AI across modern industries",
      "Roles of Data Scientists, ML Engineers and AI Engineers",
      "Understanding structured, semi-structured and unstructured data",
      "Data Science lifecycle and problem-solving approach",
      "Converting real-world problems into analytical and AI solutions",
      "Understanding responsible AI, fairness and bias",
    ],
    "You will understand the AI ecosystem and how organizations use data and intelligent systems to solve real-world problems.",
    "Updated for 2027",
  ],
  [
    "Python Programming for Data Science & AI",
    [
      "Python programming fundamentals",
      "Variables, data types and operators",
      "Lists, tuples, sets and dictionaries",
      "Conditional statements and loops",
      "Functions, modules and packages",
      "List comprehension and lambda functions",
      "Object-oriented programming fundamentals",
      "File handling and exception handling",
      "Working with Jupyter Notebook",
      "Writing reusable Python programs for data processing",
    ],
    "You will develop the Python programming skills required to work with data and build machine learning and AI applications.",
    "Updated for 2027",
  ],
  [
    "Data Engineering Fundamentals & Data Transformation",
    [
      "Introduction to NumPy and Pandas",
      "NumPy arrays and numerical computations",
      "Understanding Series and DataFrames",
      "Working with CSV, Excel and JSON files",
      "Data filtering, sorting and aggregation",
      "Handling missing values and duplicate records",
      "Combining and transforming data",
      "Identifying and treating outliers",
      "Categorical data encoding",
      "Data normalization and standardization",
      "Introduction to feature engineering",
    ],
    "You will learn to convert unorganized raw data into clean, structured and meaningful information suitable for analysis and machine learning.",
    "Updated for 2027",
  ],
  [
    "Exploratory Data Analysis, Statistics & Visualization",
    [
      "Fundamentals of Exploratory Data Analysis (EDA)",
      "Univariate, bivariate and multivariate analysis",
      "Data visualization using Matplotlib and Seaborn",
      "Histograms, scatter plots, box plots and heatmaps",
      "Mean, median, mode and standard deviation",
      "Probability and probability distributions",
      "Correlation and covariance",
      "Correlation vs causation",
      "Hypothesis testing fundamentals",
      "Understanding confidence intervals",
      "Identifying patterns, relationships and trends",
      "Communicating insights through visual storytelling",
    ],
    "You will learn to uncover hidden patterns in data, validate assumptions using statistics and communicate meaningful insights through visualizations.",
    "Updated for 2027",
  ],
  [
    "Supervised Machine Learning & Predictive Intelligence",
    [
      "Fundamentals of machine learning",
      "Understanding supervised learning",
      "Training and testing data",
      "Linear regression",
      "Multiple linear regression",
      "Logistic regression",
      "Decision trees",
      "Random Forest",
      "K-Nearest Neighbors (KNN)",
      "Naive Bayes",
      "Support Vector Machine (SVM) fundamentals",
      "Overfitting and underfitting",
      "Model evaluation techniques",
      "Accuracy, precision, recall and F1-score",
      "Confusion matrix",
      "Cross-validation and hyperparameter tuning fundamentals",
    ],
    "You will build, train, evaluate and compare machine learning models capable of making predictions and intelligent classifications.",
    "Updated for 2027",
  ],
  [
    "Unsupervised Learning & Intelligent Pattern Discovery",
    [
      "Understanding unsupervised machine learning",
      "Clustering fundamentals",
      "K-Means clustering",
      "Hierarchical clustering",
      "DBSCAN clustering",
      "Optimal cluster selection",
      "Elbow method and silhouette score",
      "Dimensionality reduction",
      "Principal Component Analysis (PCA)",
      "Introduction to anomaly detection",
      "Isolation Forest fundamentals",
      "Discovering hidden patterns in unlabeled data",
    ],
    "You will discover patterns, group similar observations and identify unusual behavior without requiring pre-labelled data.",
    "Updated for 2027",
  ],
  [
    "Artificial Neural Networks & Deep Learning",
    [
      "Introduction to Deep Learning",
      "Machine Learning vs Deep Learning",
      "Understanding biological and artificial neurons",
      "Perceptrons and neural network architecture",
      "Input, hidden and output layers",
      "Weights and biases",
      "Activation functions: ReLU, Sigmoid and Softmax",
      "Forward propagation and backpropagation",
      "Loss functions and gradient descent",
      "Epochs, batches and learning rates",
      "Introduction to TensorFlow and Keras",
      "Building and training an Artificial Neural Network",
    ],
    "You will understand how artificial neural networks learn from data and develop your own deep learning models.",
    "New in Summer 2027",
  ],
  [
    "Convolutional Neural Networks (CNN)",
    [
      "Introduction to Convolutional Neural Networks",
      "Understanding images as numerical data",
      "CNN architecture and working principles",
      "Convolution operations",
      "Filters and kernels",
      "Feature map generation",
      "Padding and stride",
      "Max pooling and average pooling",
      "Flattening and fully connected layers",
      "Image feature extraction",
      "Image classification using CNN",
      "Image augmentation techniques",
      "Training and evaluating CNN models",
    ],
    "You will build deep learning models capable of automatically extracting visual features and recognizing patterns in images.",
    "New in Summer 2027",
  ],
  [
    "Computer Vision & Visual Intelligence",
    [
      // Printed as the first three lines of the module in the outline.
      "Object detection",
      "Image processing",
      "Visual inspection",
      "Introduction to Computer Vision",
      "Understanding pixels, channels and image representation",
      "Computer Vision using OpenCV",
      "Image resizing, cropping and transformation",
      "Color spaces and grayscale conversion",
      "Image filtering and noise reduction",
      "Thresholding and edge detection",
      "Contour detection",
      "Object localization and detection fundamentals",
      "Understanding bounding boxes",
      "Image recognition using deep learning",
      "Real-world applications of Computer Vision",
    ],
    "You will develop AI solutions that can process images, identify visual information and recognize objects.",
    "Expanded for Summer 2027",
  ],
  [
    "Natural Language Processing (NLP)",
    [
      "Introduction to Natural Language Processing",
      "Understanding structured and unstructured text",
      "Text cleaning and preprocessing",
      "Tokenization",
      "Stop word removal",
      "Stemming and lemmatization",
      "Bag of Words",
      "N-Grams",
      "TF-IDF",
      "Introduction to word embeddings",
      "Text feature extraction",
      "Text classification",
      "Sentiment analysis",
      "NLP using NLTK and Scikit-learn",
      "Evaluating NLP model performance",
      "Real-world applications of NLP",
    ],
    "You will build intelligent applications capable of analyzing, understanding and classifying human language.",
    "Expanded for Summer 2027",
  ],
  [
    "Recurrent Neural Networks (RNN)",
    [
      "Introduction to sequential data",
      "Traditional Neural Networks vs Recurrent Neural Networks",
      "Understanding RNN architecture",
      "Hidden states and sequential memory",
      "Sequence-to-sequence learning fundamentals",
      "One-to-many and many-to-one architectures",
      "Preparing sequential data",
      "Recurrent layers using TensorFlow and Keras",
      "Text classification using RNN",
      "Basic sequence prediction",
      "Understanding limitations of traditional RNNs",
      "Evaluating sequential learning models",
    ],
    "You will understand how neural networks learn from ordered information and build RNN-based models for sequential data and text analysis.",
    "New in Summer 2027",
  ],
  [
    "Reinforcement Learning & Intelligent Decision-Making",
    [
      "Introduction to Reinforcement Learning",
      "Supervised Learning vs Unsupervised Learning vs Reinforcement Learning",
      "Understanding agents and environments",
      "States, actions and rewards",
      "Positive and negative rewards",
      "Reward functions",
      "Policies and value functions",
      "Markov Decision Process fundamentals",
      "Exploration vs exploitation",
      "Q-Learning algorithm",
      "Understanding Q-Tables",
      "Training agents in simulated environments",
      "Evaluating agent performance",
      "Applications in robotics, gaming and automation",
    ],
    "You will develop intelligent agents that learn through interaction, feedback and rewards to improve their decision-making abilities.",
    "New in Summer 2027",
  ],
];

export interface DsProject {
  label: string;
  tag: string;
  title: string;
  intro: string;
  points: string[];
  tech?: string[];
}

const minor = (n: number, title: string, intro: string, implementations: string[], deliverable: string): DsProject => ({
  label: `Minor Project ${n}`,
  tag: "New for 2027",
  title,
  intro,
  points: ["Key Implementations:", ...implementations, `Deliverable: ${deliverable}`],
});

// Minor Projects 1-6 follow Modules 4, 5, 6, 9, 11 and 12; the Major Project closes the course.
export const DS_PROJECTS: DsProject[] = [
  minor(
    1,
    "Smart City Traffic & Mobility Intelligence",
    "Analyze urban transportation patterns to identify traffic congestion, peak travel periods and transportation inefficiencies.",
    [
      "Data cleaning and transformation",
      "Traffic pattern analysis",
      "Statistical analysis",
      "Visual analytics and insights",
      "Data-driven traffic management recommendations",
    ],
    "A visual transportation analytics report."
  ),
  minor(
    2,
    "Intelligent Delivery Delay Prediction",
    "Build a machine learning system that identifies orders at risk of delayed delivery based on operational factors.",
    ["Feature engineering", "Supervised machine learning", "Classification algorithms", "Model performance comparison", "Delivery risk prediction"],
    "A predictive delivery-risk analysis system."
  ),
  minor(
    3,
    "Intelligent Industrial Equipment Anomaly Detection",
    "Develop an intelligent system that identifies unusual machine behavior using industrial sensor readings.",
    ["Sensor data analysis", "Unsupervised learning", "Anomaly detection", "Abnormal behavior identification", "Visualization of equipment health"],
    "An intelligent equipment health analysis prototype."
  ),
  minor(
    4,
    "AI-Powered Smart Waste Classification System",
    "Develop a visual intelligence system that automatically identifies and categorizes waste materials for intelligent recycling.",
    ["Image preprocessing using OpenCV", "CNN architecture", "Image classification", "Image augmentation", "Classification performance evaluation"],
    "An AI-based waste recognition prototype."
  ),
  minor(
    5,
    "Intelligent Customer Support Ticket Classifier",
    "Build an intelligent text-processing system that understands customer queries and automatically categorizes support requests.",
    [
      "Natural Language Processing",
      "Text preprocessing and vectorization",
      "Traditional ML-based text classification",
      "RNN-based text classification",
      "Comparison of classification performance",
    ],
    "An intelligent support ticket categorization prototype."
  ),
  minor(
    6,
    "Self-Learning Warehouse Navigation Robot",
    "Build a simulated intelligent robot that learns to navigate a warehouse, avoid obstacles and discover efficient routes.",
    [
      "Simulated warehouse environment",
      "Agent, states and actions",
      "Reward and penalty mechanisms",
      "Q-Learning",
      "Route optimization through repeated learning",
    ],
    "A self-learning robotic navigation simulation."
  ),
  {
    label: "Major Project – Summer 2027",
    tag: "Brand New Major Project",
    title: "AI-Powered Smart Manufacturing & Quality Intelligence System",
    intro:
      "Integrating Data Science, Machine Learning, Deep Learning, Computer Vision and NLP. Develop an intelligent manufacturing assistant that analyzes industrial information, identifies defective products, predicts quality risks and understands textual reports to support better operational decisions.",
    points: [
      "Major Project Components:",
      "Industrial Data Intelligence: Analyze manufacturing information, identify production patterns and uncover quality-related insights using Data Science.",
      "Intelligent Quality Risk Prediction: Develop supervised machine learning models to predict potential product quality problems.",
      "AI-Based Visual Defect Classification: Use CNN and Computer Vision to identify defective and non-defective products through image analysis.",
      "Intelligent Industrial Report Analysis: Apply NLP to understand and categorize textual inspection reports and operator feedback.",
      "Integrated Intelligence & Visual Reporting: Combine analytical insights, model predictions and visual inspection results into a unified analytical prototype.",
      "Major Project Learning Outcome:",
      "You will develop an end-to-end AI project that combines multiple Data Science and Artificial Intelligence technologies to address a real-world industrial problem, strengthening your technical portfolio and interview readiness.",
    ],
  },
];

export const DS_PROJECTS_AFTER: Record<number, number[]> = { 4: [1], 5: [2], 6: [3], 9: [4], 11: [5], 12: [6, 7] };

// Career Explorer data (LW-Career-Explorer). Module and project numbers refer to
// DS_MODULES / DS_PROJECTS above (projects 1-6 are the minor projects).
export const DS_CAREER_EXPLORER: CareerExplorerData = {
  programName: "Data Science with Machine Learning & Artificial Intelligence",
  defaultRole: 2,
  roles: [
    {
      name: "Data Analyst",
      icon: "chart",
      level: "Entry-level career pathway",
      description: "Transform raw data into meaningful insights and support data-driven business decisions.",
      skills: ["Python", "NumPy", "Pandas", "Statistics", "Matplotlib", "Seaborn"],
      modules: [2, 3, 4],
      projects: [1],
      major: "Industrial Data Intelligence",
    },
    {
      name: "Junior Data Scientist",
      icon: "flask",
      level: "Entry-level career pathway",
      description: "Discover hidden patterns, analyze complex datasets and develop predictive machine learning models.",
      skills: ["Python", "Pandas", "Statistics", "Scikit-learn", "Feature Engineering", "Predictive Modeling"],
      modules: [3, 4, 5, 6],
      projects: [1, 2, 3],
      major: "Intelligent Quality Risk Prediction",
    },
    {
      name: "Machine Learning Engineer",
      icon: "brain",
      level: "Specialization pathway",
      description: "Develop intelligent systems that learn from data, make predictions and identify unusual patterns.",
      skills: ["Python", "Scikit-learn", "Random Forest", "Clustering", "Model Evaluation", "Anomaly Detection"],
      modules: [3, 5, 6],
      projects: [2, 3],
      major: "Intelligent Quality Risk Prediction",
    },
    {
      name: "AI Engineer",
      icon: "bot",
      level: "Specialization pathway",
      description:
        "Build intelligent prototypes combining machine learning, visual recognition, natural language processing and decision-making.",
      skills: ["Python", "TensorFlow", "Keras", "OpenCV", "NLP", "Q-Learning"],
      modules: [5, 7, 9, 10, 12],
      projects: [4, 5, 6],
      major: "Integrated Intelligence & Visual Reporting",
    },
    {
      name: "Deep Learning Engineer",
      icon: "network",
      level: "Specialization pathway",
      description: "Design and train neural networks that learn complex patterns from visual and sequential information.",
      skills: ["TensorFlow", "Keras", "ANN", "CNN", "RNN", "Backpropagation"],
      modules: [7, 8, 11],
      projects: [4, 5],
      major: "AI-Based Visual Defect Classification",
    },
    {
      name: "Computer Vision Engineer",
      icon: "eye",
      level: "Specialization pathway",
      description: "Create AI prototypes that process images, recognize objects and identify visual defects.",
      skills: ["OpenCV", "CNN", "Image Processing", "TensorFlow", "Image Classification"],
      modules: [7, 8, 9],
      projects: [4],
      major: "AI-Based Visual Defect Classification",
    },
    {
      name: "NLP Engineer",
      icon: "message",
      level: "Specialization pathway",
      description:
        "Develop intelligent systems that analyze and classify human language, including real-world customer queries.",
      skills: ["NLTK", "Scikit-learn", "TF-IDF", "Tokenization", "RNN", "Sentiment Analysis"],
      modules: [5, 10, 11],
      projects: [5],
      major: "Intelligent Industrial Report Analysis",
    },
    {
      name: "AI/ML Research Intern",
      icon: "microscope",
      level: "Internship pathway",
      description: "Experiment with algorithms, compare model performance and explore intelligent decision-making.",
      skills: ["Python", "Statistics", "Model Evaluation", "Neural Networks", "Q-Learning", "Gymnasium"],
      modules: [1, 4, 5, 7, 12],
      projects: [2, 5, 6],
      major: "Integrated Intelligence & Visual Reporting",
    },
  ],
};
