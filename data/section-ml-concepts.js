StudyHub.registerSection({
  id: "ml-concepts",
  title: "Machine Learning Concepts",
  domain: "Machine Learning",
  weight: "15–20%",
  icon: "📊",
  order: 1,
  summary: "Machine learning questions test whether you can **match the problem type to the technique** and understand the basic training vocabulary. Focus on regression, classification, clustering, dataset splits, features versus labels, and simple evaluation metrics.",

  notes: [
    {
      heading: "Core Machine Learning Decision Map",
      intro: "AI-900 keeps machine learning at a fundamentals level. Identify what the model is trying to predict or discover.",
      table: {
        headers: ["Goal", "Technique", "Typical output"],
        rows: [
          ["Predict a number", "Regression", "Price, sales amount, temperature, duration"],
          ["Predict a category or label", "Classification", "Spam or not spam, churn risk, product type"],
          ["Group unlabeled records by similarity", "Clustering", "Customer segments or document groups"],
          ["Learn complex patterns with layered neural networks", "Deep learning", "Vision, speech, language, generative AI patterns"]
        ]
      },
      tip: "Ask first: number, category, or group? Number = regression, category = classification, groups without labels = clustering."
    },
    {
      heading: "Regression",
      points: [
        "**Regression** predicts a continuous numeric value, such as a house price, monthly sales amount, taxi fare, or temperature.",
        "The label is a number. The model learns from historical examples where the numeric answer is already known.",
        "Regression is supervised learning because training data includes the correct value for each example.",
        "Common evaluation metrics include **R-squared**, **MAE**, **MSE**, and **RMSE** at a high level."
      ],
      tip: "If the answer could be plotted on a number line, regression is probably the right technique."
    },
    {
      heading: "Classification",
      points: [
        "**Classification** predicts a category, class, or label rather than a numeric amount.",
        "**Binary classification** has two possible classes, such as spam or not spam, churn or no churn, approved or denied.",
        "**Multiclass classification** has more than two classes, such as low, medium, high risk or product category A, B, C, D.",
        "Classification is supervised learning because training data includes the correct class labels."
      ],
      table: {
        headers: ["Classification type", "Number of classes", "Example"],
        rows: [
          ["Binary", "Two", "Will the customer churn: yes or no"],
          ["Multiclass", "Three or more", "Which product category: laptop, phone, tablet, accessory"],
          ["Multilabel", "Multiple labels can apply", "A support ticket can be billing and urgent"]
        ]
      },
      tip: "Class labels are not numbers to calculate with. A product category numbered 1, 2, or 3 is still classification if the number is just a label."
    },
    {
      heading: "Clustering and Unsupervised Learning",
      points: [
        "**Clustering** groups similar records together when the training data has no known labels.",
        "Common scenarios include customer segmentation, grouping similar documents, or finding patterns in unlabeled data.",
        "Clustering is unsupervised learning because there is no correct answer column during training.",
        "The model discovers structure; a person usually interprets what each cluster means afterward."
      ],
      tip: "If the scenario says no historical labels or wants natural groups, choose clustering."
    },
    {
      heading: "Supervised vs Unsupervised Learning",
      table: {
        headers: ["Learning type", "Training data has labels?", "Common techniques", "Example"],
        rows: [
          ["Supervised learning", "Yes", "Regression, classification", "Train on houses with known sale prices"],
          ["Unsupervised learning", "No", "Clustering", "Group customers by behavior without predefined segments"],
          ["Deep learning", "Can be supervised, unsupervised, or generative", "Neural networks", "Train a vision or language model on large datasets"]
        ]
      },
      tip: "The word label is the key. Known labels during training usually mean supervised learning."
    },
    {
      heading: "Features, Labels, and Datasets",
      points: [
        "A **feature** is an input used to make a prediction, such as square footage, customer age, purchase history, or message text.",
        "A **label** is the known answer during supervised training, such as sale price or spam category.",
        "Rows are observations or examples. Columns often contain features, and one column may be the label.",
        "Feature selection and data quality matter because models learn patterns from the data they are given."
      ],
      table: {
        headers: ["Dataset column", "Role in a house price model"],
        rows: [
          ["Square feet", "Feature"],
          ["Number of bedrooms", "Feature"],
          ["Neighborhood", "Feature"],
          ["Sale price", "Label"]
        ]
      },
      tip: "Features are inputs. Label is the answer the supervised model learns to predict."
    },
    {
      heading: "Training, Validation, and Test Splits",
      points: [
        "The **training set** is used to fit the model and learn patterns.",
        "The **validation set** is used during development to compare models and tune settings such as hyperparameters.",
        "The **test set** is held back until the end to estimate how well the final model performs on unseen data.",
        "A good split helps detect overfitting, where a model memorizes training data but performs poorly on new data."
      ],
      table: {
        headers: ["Dataset split", "Used for", "When used"],
        rows: [
          ["Training", "Learn model parameters", "During model fitting"],
          ["Validation", "Tune and compare models", "During development"],
          ["Test", "Final unbiased evaluation", "After model selection"]
        ]
      },
      tip: "Do not train on the test data. The test set is for the final check on unseen examples."
    },
    {
      heading: "Evaluation Metrics",
      intro: "Metrics depend on the type of model. You do not need advanced math for AI-900, but you should know what each metric is for.",
      table: {
        headers: ["Model type", "Metric", "Meaning"],
        rows: [
          ["Classification", "Accuracy", "Overall proportion of correct predictions"],
          ["Classification", "Precision", "Of predicted positives, how many were correct"],
          ["Classification", "Recall", "Of actual positives, how many were found"],
          ["Classification", "Confusion matrix", "Counts of true positives, false positives, true negatives, false negatives"],
          ["Regression", "R-squared", "How much variation is explained by the model"],
          ["Regression", "MAE", "Average absolute prediction error"]
        ]
      },
      tip: "Classification metrics evaluate labels. Regression metrics evaluate numeric prediction error."
    },
    {
      heading: "Deep Learning, Neural Networks, and Transformers",
      points: [
        "**Deep learning** uses neural networks with many layers to learn complex patterns from large datasets.",
        "Neural networks are commonly used for computer vision, speech, natural language, and generative AI workloads.",
        "A **Transformer** is a neural network architecture that is especially important for language models because it learns relationships between tokens in context.",
        "Large language models are based on Transformer-style architectures and generate text by predicting likely next tokens."
      ],
      tip: "For AI-900, know the relationship: deep learning uses neural networks; Transformers are the foundation for many modern LLMs."
    },
    {
      heading: "Exam skills mapping",
      intro: "This section maps to the official objectives **Identify common machine learning techniques** and **Identify core machine learning concepts**:",
      points: [
        "Identify **regression**, **classification**, and **clustering** scenarios.",
        "Describe **supervised** versus **unsupervised** learning.",
        "Understand **deep learning**, neural networks, and the **Transformer** architecture at a fundamentals level.",
        "Identify **features** and **labels** in a dataset.",
        "Describe **training**, **validation**, and **test** datasets and why they are split.",
        "Recognize basic evaluation concepts such as accuracy, precision, recall, confusion matrix, R-squared, and MAE."
      ]
    }
  ],

  flashcards: [
    { front: "Regression predicts what kind of value?", back: "A **numeric value**, such as price, temperature, fare, sales amount, or duration." },
    { front: "Classification predicts what kind of value?", back: "A **category or label**, such as spam or not spam, product type, risk level, or churn status." },
    { front: "Clustering is used for what?", back: "Grouping unlabeled data by similarity, such as customer segments or similar documents." },
    { front: "Number, category, or group: house price?", back: "**Regression** because the target is a numeric price." },
    { front: "Number, category, or group: spam detection?", back: "**Classification** because the target is a label, spam or not spam." },
    { front: "Number, category, or group: customer segmentation with no predefined labels?", back: "**Clustering** because the model discovers groups in unlabeled data." },
    { front: "What is supervised learning?", back: "Training with examples that include known labels, commonly for regression and classification." },
    { front: "What is unsupervised learning?", back: "Training without known labels so the model discovers patterns, commonly clustering." },
    { front: "Feature vs label", back: "Features are input variables. The label is the known answer a supervised model learns to predict." },
    { front: "In a sales forecast model, historical advertising spend is what?", back: "A **feature** because it is an input used to predict the label." },
    { front: "In a sales forecast model, next month revenue is what?", back: "The **label** if it is the value the model is trained to predict." },
    { front: "What is the training dataset used for?", back: "To fit the model and learn patterns from examples." },
    { front: "What is the validation dataset used for?", back: "To compare models and tune hyperparameters during development." },
    { front: "What is the test dataset used for?", back: "To evaluate the final selected model on unseen data." },
    { front: "What is overfitting?", back: "When a model performs well on training data but poorly on new data because it memorized noise or overly specific patterns." },
    { front: "Accuracy measures what?", back: "The overall proportion of classification predictions that are correct." },
    { front: "Precision vs recall", back: "Precision asks: of predicted positives, how many were correct? Recall asks: of actual positives, how many were found?" },
    { front: "What does a confusion matrix show?", back: "Counts of correct and incorrect classification results, such as true positives, false positives, true negatives, and false negatives." },
    { front: "Which metrics fit regression?", back: "Regression uses numeric error metrics such as **MAE**, **MSE**, **RMSE**, and **R-squared**." },
    { front: "What architecture is the basis of many large language models?", back: "The **Transformer** architecture, a neural network design that models relationships between tokens in context." }
  ],

  questions: [
    {
      id: "mlc-q1", type: "single",
      question: "A model predicts the selling price of a used car based on mileage, age, and model. Which machine learning technique is this?",
      options: ["Regression", "Classification", "Clustering", "Entity recognition"],
      correct: [0],
      explanation: "The model predicts a numeric value, the selling price. Predicting a continuous number is a regression problem.",
      tip: "Numeric target values such as price, cost, and temperature point to regression."
    },
    {
      id: "mlc-q2", type: "single",
      question: "A model predicts whether an email is spam or not spam. Which technique is the best match?",
      options: ["Regression", "Binary classification", "Clustering", "Key phrase extraction"],
      correct: [1],
      explanation: "The output has two classes: spam and not spam. That makes it binary classification.",
      tip: "Two possible labels = binary classification."
    },
    {
      id: "mlc-q3", type: "single",
      question: "A marketing team wants to group customers into natural segments without any existing segment labels. Which technique should they use?",
      options: ["Clustering", "Regression", "Binary classification", "Named entity recognition"],
      correct: [0],
      explanation: "Clustering groups unlabeled records by similarity. The scenario explicitly says there are no existing segment labels.",
      tip: "No known labels plus a goal to group similar records = clustering."
    },
    {
      id: "mlc-q4", type: "single",
      question: "A model predicts whether a support ticket is billing, technical, account, or security. Which kind of classification is this?",
      options: ["Regression", "Binary classification", "Multiclass classification", "Clustering"],
      correct: [2],
      explanation: "The model predicts one label from more than two categories, so it is multiclass classification. Binary classification has exactly two classes.",
      tip: "Three or more possible classes = multiclass classification."
    },
    {
      id: "mlc-q5", type: "single",
      question: "A training dataset contains house size, number of bedrooms, neighborhood, and the known sale price for each house. In this dataset, what is sale price?",
      options: ["A feature", "The label", "A cluster", "A hyperparameter"],
      correct: [1],
      explanation: "The label is the known answer the supervised model learns to predict. In a house price model, sale price is the target label.",
      tip: "The column you want the model to predict is the label."
    },
    {
      id: "mlc-q6", type: "single",
      question: "In a model that predicts customer churn, customer age, subscription length, and usage count are examples of what?",
      options: ["Features", "Labels", "Clusters", "Confusion matrix values"],
      correct: [0],
      explanation: "Features are input variables used to make a prediction. Customer age, subscription length, and usage count are inputs to the churn model.",
      tip: "Inputs are features. The predicted answer is the label."
    },
    {
      id: "mlc-q7", type: "single",
      question: "Which dataset split is used to fit the model and learn patterns?",
      options: ["Training set", "Validation set", "Test set", "Production set"],
      correct: [0],
      explanation: "The training set is used during model fitting so the algorithm can learn patterns from examples. Validation and test data are used for evaluation.",
      tip: "Training data trains. Validation tunes. Test checks the final model."
    },
    {
      id: "mlc-q8", type: "single",
      question: "Which dataset split should be held back until the end to estimate final model performance on unseen data?",
      options: ["Training set", "Test set", "Feature set", "Label set"],
      correct: [1],
      explanation: "The test set is reserved for final evaluation after model selection. Using it repeatedly during training can give an overly optimistic estimate.",
      tip: "The test set is the final exam for the model."
    },
    {
      id: "mlc-q9", type: "single",
      question: "A model performs extremely well on training data but poorly on new customer records. What problem is this?",
      options: ["Overfitting", "Translation", "Under-sampling only", "Clustering"],
      correct: [0],
      explanation: "Overfitting occurs when a model memorizes the training data or noise instead of learning patterns that generalize to new data.",
      tip: "Great training performance plus poor new-data performance = overfitting."
    },
    {
      id: "mlc-q10", type: "single",
      question: "Which metric is commonly used to describe the overall proportion of correct predictions in a classification model?",
      options: ["Accuracy", "Mean absolute error", "R-squared", "Training split"],
      correct: [0],
      explanation: "Accuracy measures the proportion of all classification predictions that are correct. MAE and R-squared are regression metrics.",
      tip: "Accuracy belongs to classification, not numeric regression error."
    },
    {
      id: "mlc-q11", type: "single",
      question: "In a medical screening model, which metric answers: of the patients who truly have the condition, how many did the model identify?",
      options: ["Precision", "Recall", "R-squared", "MAE"],
      correct: [1],
      explanation: "Recall measures how many actual positives were found by the model. It is important when missing a true positive is costly.",
      tip: "Recall is about finding actual positives."
    },
    {
      id: "mlc-q12", type: "single",
      question: "Which metric answers: of the records the model predicted as positive, how many were actually positive?",
      options: ["Precision", "Recall", "R-squared", "Cluster count"],
      correct: [0],
      explanation: "Precision measures the correctness of positive predictions. High precision means predicted positives are usually truly positive.",
      tip: "Precision focuses on predicted positives."
    },
    {
      id: "mlc-q13", type: "single",
      question: "Which evaluation artifact shows true positives, false positives, true negatives, and false negatives?",
      options: ["Confusion matrix", "Feature store", "Regression line", "Data asset"],
      correct: [0],
      explanation: "A confusion matrix summarizes classification results by showing counts of correct and incorrect predictions across classes.",
      tip: "The word confusion is tied to classification counts."
    },
    {
      id: "mlc-q14", type: "single",
      question: "A model predicts tomorrow's temperature. Which evaluation metric type is most appropriate?",
      options: ["Regression error metric such as MAE", "Confusion matrix only", "Precision only", "Recall only"],
      correct: [0],
      explanation: "Temperature is numeric, so this is regression. Regression models are evaluated with numeric error metrics such as mean absolute error.",
      tip: "Numeric prediction uses numeric error metrics."
    },
    {
      id: "mlc-q15", type: "multi",
      question: "Which scenarios are regression problems? (Select all that apply.)",
      options: [
        "Predict next month's electricity usage in kilowatt-hours",
        "Predict the selling price of a home",
        "Predict whether a transaction is fraudulent or legitimate",
        "Predict tomorrow's temperature"
      ],
      correct: [0, 1, 3],
      explanation: "Electricity usage, home price, and temperature are numeric values, so they are regression problems. Fraudulent or legitimate is a category, so it is classification.",
      tip: "Select the options where the target is a number you can measure."
    },
    {
      id: "mlc-q16", type: "multi",
      question: "Which scenarios are classification problems? (Select all that apply.)",
      options: [
        "Predict whether a customer will churn",
        "Assign a news article to sports, finance, or politics",
        "Predict the exact monthly revenue amount",
        "Label a support ticket as low, medium, or high priority"
      ],
      correct: [0, 1, 3],
      explanation: "Churn yes or no, article category, and priority level are labels, so they are classification problems. Monthly revenue amount is numeric, so it is regression.",
      tip: "Labels and categories point to classification even when the label names imply order, such as low, medium, high."
    },
    {
      id: "mlc-q17", type: "multi",
      question: "Which statements about supervised and unsupervised learning are TRUE? (Select all that apply.)",
      options: [
        "Supervised learning uses training examples with known labels",
        "Regression and classification are common supervised techniques",
        "Clustering usually works with unlabeled data",
        "Unsupervised learning always predicts a known label"
      ],
      correct: [0, 1, 2],
      explanation: "Supervised learning uses labels and includes regression and classification. Clustering is unsupervised and typically uses unlabeled data. Unsupervised learning does not require known labels.",
      tip: "Known answer column = supervised. No answer column and discovering groups = unsupervised."
    },
    {
      id: "mlc-q18", type: "single",
      question: "Which technology is the foundation for many modern large language models?",
      options: ["Transformer neural network architecture", "Confusion matrix", "K-means cluster label", "Mean absolute error"],
      correct: [0],
      explanation: "Transformer architectures are the basis of many modern large language models. They are neural network architectures designed to model token relationships in context.",
      tip: "LLMs are closely associated with Transformers."
    },
    {
      id: "mlc-q19", type: "single",
      question: "Which statement best describes deep learning?",
      options: [
        "A technique that uses neural networks with multiple layers to learn complex patterns",
        "A metric that measures classification accuracy",
        "A required step that deletes all labels from data",
        "A type of database index for search"
      ],
      correct: [0],
      explanation: "Deep learning uses neural networks with many layers to learn complex patterns, often from large datasets. It is common in vision, speech, language, and generative AI.",
      tip: "Deep learning means layered neural networks, not a specific metric or database."
    },
    {
      id: "mlc-q20", type: "single",
      question: "A validation dataset is most directly used for which purpose?",
      options: ["Tuning and comparing models during development", "Training the final model only", "Storing production predictions", "Replacing all labels"],
      correct: [0],
      explanation: "Validation data is used during model development to compare models and tune hyperparameters. The test set is kept for final evaluation.",
      tip: "Validation helps choose and tune; test verifies at the end."
    },
    {
      id: "mlc-q21", type: "multi",
      question: "Which are examples of features in a model predicting flight delay minutes? (Select all that apply.)",
      options: [
        "Scheduled departure time",
        "Weather conditions",
        "Aircraft type",
        "Actual delay minutes to be predicted"
      ],
      correct: [0, 1, 2],
      explanation: "Scheduled time, weather, and aircraft type are inputs that help predict the target. Actual delay minutes is the label because it is the value being predicted.",
      tip: "Inputs are features; the predicted value is the label."
    },
    {
      id: "mlc-q22", type: "single",
      question: "A retailer has unlabeled purchase histories and wants the model to discover groups of shoppers with similar behavior. Which learning type is this?",
      options: ["Unsupervised learning", "Supervised learning", "Binary classification", "Regression"],
      correct: [0],
      explanation: "The data has no labels, and the goal is to discover groups. That is unsupervised learning, commonly implemented with clustering.",
      tip: "Unlabeled data plus discovered groups = unsupervised clustering."
    }
  ]
});
