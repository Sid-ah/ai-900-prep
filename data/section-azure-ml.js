StudyHub.registerSection({
  id: "azure-ml",
  title: "Azure Machine Learning",
  domain: "Machine Learning",
  weight: "15–20%",
  icon: "🤖",
  order: 2,
  summary: "Azure Machine Learning is the central Azure service for building, training, tracking, managing, and deploying machine learning models. AI-900 focuses on **which Azure ML capability fits the scenario**: studio, AutoML, designer, compute, data assets, model registry, endpoints, and MLflow tracking.",

  notes: [
    {
      heading: "Azure Machine Learning at a Glance",
      intro: "Azure Machine Learning provides a workspace for the end-to-end machine learning lifecycle, from data and training through deployment.",
      table: {
        headers: ["Need", "Azure ML capability"],
        rows: [
          ["Central web portal for ML work", "Azure Machine Learning studio"],
          ["Automatically try algorithms and settings", "Automated machine learning"],
          ["Build pipelines visually with drag-and-drop", "Azure ML designer"],
          ["Run notebooks or experiments", "Compute instance or compute cluster"],
          ["Track models and experiments", "MLflow and Azure ML jobs"],
          ["Deploy predictions", "Real-time endpoints or batch endpoints"]
        ]
      },
      tip: "For AI-900, match the requirement to the capability. AutoML chooses models, designer builds no-code pipelines, endpoints serve predictions."
    },
    {
      heading: "Azure ML Studio and Workspaces",
      points: [
        "Azure Machine Learning **studio** is the web interface for managing experiments, jobs, data, compute, models, endpoints, and environments.",
        "An Azure ML **workspace** is the top-level resource that organizes the assets used in machine learning projects.",
        "Data scientists can use notebooks, AutoML, designer, jobs, and model management from the same workspace.",
        "Studio is not a model by itself; it is the central place to create and manage the ML lifecycle."
      ],
      tip: "If the question asks for the central portal or workspace UI for ML assets, choose Azure Machine Learning studio."
    },
    {
      heading: "Automated Machine Learning",
      points: [
        "**Automated ML** trains and compares multiple algorithms and preprocessing options for common tasks such as classification, regression, and forecasting.",
        "It helps users build models without manually writing all training code or testing every algorithm themselves.",
        "AutoML can select a suitable algorithm and tune **hyperparameters** based on the target metric.",
        "It is especially useful when you know the prediction goal but want Azure ML to find a strong model quickly."
      ],
      table: {
        headers: ["Scenario", "Use AutoML?", "Reason"],
        rows: [
          ["Find the best model for predicting house prices", "Yes", "Regression model selection and tuning"],
          ["Classify support tickets with minimal code", "Yes", "Classification model selection"],
          ["Create a custom neural network architecture from scratch", "No", "Requires custom training code"],
          ["Drag data prep and train steps onto a canvas", "No", "That points to designer"]
        ]
      },
      tip: "Keywords like automatically select algorithm, compare models, and tune hyperparameters point to AutoML."
    },
    {
      heading: "Azure ML Designer",
      points: [
        "Azure ML designer is a **no-code drag-and-drop** environment for building machine learning pipelines.",
        "Users add modules for data input, transformations, model training, scoring, and evaluation on a visual canvas.",
        "Designer is useful for learners, analysts, and teams that want repeatable pipelines without writing code for every step.",
        "Designer can train and publish models, but the exam clue is usually the visual pipeline experience."
      ],
      tip: "Visual canvas, drag-and-drop modules, or no-code pipeline = Azure ML designer."
    },
    {
      heading: "Compute Options",
      intro: "Azure ML separates where you author work from where training jobs run.",
      table: {
        headers: ["Compute type", "Best use", "Exam trigger"],
        rows: [
          ["Compute instance", "Personal development VM for notebooks", "Data scientist needs an interactive workstation"],
          ["Compute cluster", "Scalable training jobs", "Run experiments in parallel or scale out training"],
          ["Inference endpoint compute", "Serve deployed models", "Real-time or batch predictions"],
          ["Local compute", "Small local testing", "Run code on your own machine"]
        ]
      },
      tip: "Interactive notebook workstation = compute instance. Scalable job execution = compute cluster."
    },
    {
      heading: "Data: Datastores and Data Assets",
      points: [
        "A **datastore** stores connection information to data locations such as Azure Storage so Azure ML can access data securely.",
        "A **data asset** is a versioned reference to data that can be reused in jobs and pipelines.",
        "Using data assets helps teams keep track of which version of data was used for training or evaluation.",
        "Data stays in storage; Azure ML manages references, access, and lineage for repeatable experiments."
      ],
      table: {
        headers: ["Concept", "Purpose"],
        rows: [
          ["Datastore", "Connect Azure ML to storage"],
          ["Data asset", "Register and version a dataset reference"],
          ["Job input", "Use a data asset or path in a training run"],
          ["Lineage", "Understand what data produced a model"]
        ]
      },
      tip: "Datastore is the connection to storage. Data asset is the reusable, versioned data reference."
    },
    {
      heading: "Model Management and MLflow",
      points: [
        "Azure ML can **register models** so teams can version, track, and reuse trained model artifacts.",
        "The model registry helps manage which model version should be deployed or promoted.",
        "**MLflow** is an open-source standard for tracking experiments, metrics, parameters, and model artifacts; Azure ML supports MLflow tracking.",
        "Tracking runs and registering models makes experiments repeatable and easier to audit."
      ],
      table: {
        headers: ["Need", "Capability"],
        rows: [
          ["Compare training metrics across runs", "MLflow tracking"],
          ["Store a trained model version", "Model registry"],
          ["Promote model v3 to production", "Registered model version"],
          ["Reproduce how a model was trained", "Run history, parameters, metrics, and data lineage"]
        ]
      },
      tip: "Metrics and parameters across experiments point to MLflow tracking. Versioned trained artifacts point to the model registry."
    },
    {
      heading: "Deployment: Real-time vs Batch Endpoints",
      table: {
        headers: ["Endpoint type", "Use when", "Example"],
        rows: [
          ["Real-time endpoint", "An application needs immediate predictions through an API", "Score one customer transaction during checkout"],
          ["Batch endpoint", "You need predictions for many records on a schedule or large file", "Score all customers overnight for churn risk"],
          ["Local testing", "Validate code before cloud deployment", "Test scoring script on a developer machine"]
        ]
      },
      points: [
        "Real-time endpoints are used for low-latency online scoring requests.",
        "Batch endpoints process large volumes of data asynchronously and return results after the job completes.",
        "Both endpoint types help operationalize trained models for applications or business processes."
      ],
      tip: "Immediate API prediction = real-time endpoint. Large scheduled scoring job = batch endpoint."
    },
    {
      heading: "Exam skills mapping",
      intro: "This section maps to the official objective **Describe Azure Machine Learning capabilities**:",
      points: [
        "Describe **automated machine learning** for automatically selecting algorithms and tuning hyperparameters.",
        "Describe **Azure ML designer** for no-code drag-and-drop machine learning pipelines.",
        "Describe **data and compute** resources, including compute instances, compute clusters, datastores, and data assets.",
        "Describe **model management and deployment**, including registering models, real-time endpoints, batch endpoints, and MLflow awareness.",
        "Describe **Azure ML studio** as the central workspace experience for machine learning assets and lifecycle management."
      ]
    }
  ],

  flashcards: [
    { front: "What is Azure Machine Learning studio?", back: "The web portal for managing Azure ML workspaces, data, compute, jobs, models, endpoints, and environments." },
    { front: "What is an Azure ML workspace?", back: "The top-level Azure ML resource that organizes machine learning assets such as data, compute, jobs, models, and endpoints." },
    { front: "What does Automated ML do?", back: "Automatically trains and compares algorithms and settings to find a good model for tasks such as classification, regression, and forecasting." },
    { front: "AutoML is best matched to which exam clue?", back: "Automatically select algorithms, compare models, or tune hyperparameters with minimal code." },
    { front: "What is Azure ML designer?", back: "A no-code, drag-and-drop visual canvas for creating machine learning pipelines." },
    { front: "Designer vs AutoML", back: "Designer builds visual pipelines with modules. AutoML automatically tries algorithms and hyperparameters to find a strong model." },
    { front: "What is a compute instance used for?", back: "An interactive cloud workstation for development, notebooks, and experimentation by a data scientist." },
    { front: "What is a compute cluster used for?", back: "Scalable compute for running training jobs, experiments, and pipelines, often with multiple nodes." },
    { front: "Compute instance vs compute cluster", back: "Compute instance = personal interactive development. Compute cluster = scalable job execution." },
    { front: "What is a datastore in Azure ML?", back: "A saved connection to a storage location, such as Azure Storage, that Azure ML can access securely." },
    { front: "What is a data asset in Azure ML?", back: "A reusable, versioned reference to data that can be used in jobs and pipelines." },
    { front: "Datastore vs data asset", back: "Datastore connects to storage. Data asset registers and versions a dataset or data path for reuse." },
    { front: "Why register a model?", back: "To store, version, track, and manage a trained model artifact for reuse and deployment." },
    { front: "What does MLflow track?", back: "Experiment runs, parameters, metrics, artifacts, and models using an open-source tracking standard supported by Azure ML." },
    { front: "What endpoint type supports immediate online predictions?", back: "A **real-time endpoint** exposes a model for low-latency API scoring." },
    { front: "What endpoint type supports scoring many records later?", back: "A **batch endpoint** processes large datasets asynchronously, often on a schedule." },
    { front: "A website needs a fraud score during checkout. Which endpoint?", back: "**Real-time endpoint** because the application needs an immediate prediction." },
    { front: "A company scores all customers for churn every night. Which endpoint?", back: "**Batch endpoint** because the job scores many records asynchronously." },
    { front: "What is a hyperparameter?", back: "A training setting chosen before or during training, such as a model option that AutoML can tune." },
    { front: "What does model lineage help answer?", back: "Which data, code, parameters, metrics, and run produced a registered model version." }
  ],

  questions: [
    {
      id: "aml-q1", type: "single",
      question: "A data scientist needs a central web portal to manage Azure ML jobs, data, compute, models, and endpoints. What should they use?",
      options: ["Azure Machine Learning studio", "Azure AI Translator", "Azure Blob Storage only", "Azure Front Door"],
      correct: [0],
      explanation: "Azure Machine Learning studio is the central web interface for managing assets and lifecycle activities in an Azure ML workspace.",
      tip: "Central portal for ML assets = Azure Machine Learning studio."
    },
    {
      id: "aml-q2", type: "single",
      question: "A team wants Azure ML to try multiple algorithms and hyperparameter values to find a good model for predicting house prices. Which capability should they use?",
      options: ["Automated machine learning", "Azure ML designer only", "Azure AI Search", "Computer vision OCR"],
      correct: [0],
      explanation: "Automated ML trains and compares multiple algorithms and settings for tasks such as regression, classification, and forecasting. House price prediction is regression.",
      tip: "Auto-select algorithms or tune hyperparameters = AutoML."
    },
    {
      id: "aml-q3", type: "single",
      question: "An analyst wants to build a machine learning pipeline by dragging modules onto a canvas instead of writing code. Which Azure ML capability fits best?",
      options: ["Azure ML designer", "MLflow tracking", "Batch endpoint", "Datastore"],
      correct: [0],
      explanation: "Azure ML designer provides a no-code, drag-and-drop visual interface for building ML pipelines with modules.",
      tip: "Drag-and-drop visual pipeline = designer."
    },
    {
      id: "aml-q4", type: "single",
      question: "A data scientist needs an interactive cloud workstation for notebooks and exploratory coding in Azure ML. Which compute resource should they create?",
      options: ["Compute instance", "Compute cluster", "Batch endpoint", "Registered model"],
      correct: [0],
      explanation: "A compute instance is an interactive cloud VM used for development, notebooks, and experimentation. Compute clusters are for scalable job execution.",
      tip: "Interactive notebook workstation = compute instance."
    },
    {
      id: "aml-q5", type: "single",
      question: "A training pipeline needs scalable compute that can run jobs in parallel and scale out. Which Azure ML compute resource is the best fit?",
      options: ["Compute cluster", "Compute instance only", "Real-time endpoint", "Data asset"],
      correct: [0],
      explanation: "Compute clusters provide scalable compute for training jobs, experiments, and pipelines. They can scale to multiple nodes for larger workloads.",
      tip: "Scalable job execution = compute cluster."
    },
    {
      id: "aml-q6", type: "single",
      question: "A workspace needs to connect securely to data stored in Azure Storage. Which Azure ML concept stores the connection information?",
      options: ["Datastore", "Model registry", "Real-time endpoint", "Confusion matrix"],
      correct: [0],
      explanation: "A datastore stores connection information for data locations such as Azure Storage so Azure ML can access the data securely.",
      tip: "Connection to storage = datastore."
    },
    {
      id: "aml-q7", type: "single",
      question: "A team wants a reusable, versioned reference to a training dataset so jobs can consistently use the same data. Which Azure ML concept should they use?",
      options: ["Data asset", "Compute instance", "Online endpoint", "System message"],
      correct: [0],
      explanation: "A data asset is a registered and versioned reference to data that can be reused in Azure ML jobs and pipelines.",
      tip: "Versioned dataset reference = data asset."
    },
    {
      id: "aml-q8", type: "single",
      question: "After training, a team wants to store and version the model artifact so it can be promoted and deployed later. What should they do?",
      options: ["Register the model", "Create a new datastore", "Delete the run history", "Use OCR"],
      correct: [0],
      explanation: "Registering a model stores the trained model artifact in the model registry with versioning and metadata so it can be managed and deployed.",
      tip: "Version and manage a trained model = register the model."
    },
    {
      id: "aml-q9", type: "single",
      question: "A web app needs to send one customer record to a model and receive a prediction immediately through an API. Which deployment target is best?",
      options: ["Real-time endpoint", "Batch endpoint", "Datastore", "Compute instance only"],
      correct: [0],
      explanation: "Real-time endpoints provide low-latency online scoring for applications that need immediate predictions through an API.",
      tip: "Immediate API scoring = real-time endpoint."
    },
    {
      id: "aml-q10", type: "single",
      question: "A retailer wants to score a file containing millions of customers once every night and save the results. Which endpoint type fits best?",
      options: ["Batch endpoint", "Real-time endpoint", "Compute instance only", "Azure AI Translator"],
      correct: [0],
      explanation: "Batch endpoints run asynchronous scoring jobs over large datasets and return results after processing. They are ideal for scheduled bulk predictions.",
      tip: "Large file or scheduled bulk scoring = batch endpoint."
    },
    {
      id: "aml-q11", type: "single",
      question: "A team wants to compare training runs by parameters, metrics, and artifacts using an open-source tracking standard supported by Azure ML. What should they use?",
      options: ["MLflow tracking", "Azure AI Search", "Text to speech", "Private endpoint"],
      correct: [0],
      explanation: "Azure ML supports MLflow, which tracks experiment runs, parameters, metrics, artifacts, and models using an open-source standard.",
      tip: "Parameters plus metrics plus run tracking = MLflow."
    },
    {
      id: "aml-q12", type: "single",
      question: "Which Azure ML feature is most directly associated with no-code visual modules for data preparation, training, scoring, and evaluation?",
      options: ["Azure ML designer", "Azure ML model registry", "Azure AI Document Intelligence", "Azure Load Balancer"],
      correct: [0],
      explanation: "Designer uses visual modules on a canvas to build pipelines for data preparation, model training, scoring, and evaluation without writing code for each step.",
      tip: "No-code modules on a canvas = designer."
    },
    {
      id: "aml-q13", type: "multi",
      question: "Which capabilities are provided by Azure Machine Learning? (Select all that apply.)",
      options: [
        "Automated machine learning",
        "Model registration and deployment",
        "Compute for training jobs",
        "Replacing all application networking services"
      ],
      correct: [0, 1, 2],
      explanation: "Azure ML provides AutoML, model management and deployment, and compute for training jobs. It does not replace general application networking services.",
      tip: "Choose ML lifecycle capabilities, not unrelated infrastructure services."
    },
    {
      id: "aml-q14", type: "multi",
      question: "Which statements about Azure ML compute are TRUE? (Select all that apply.)",
      options: [
        "Compute instances are useful for interactive notebooks",
        "Compute clusters can scale training jobs",
        "Real-time endpoints are used to serve deployed models",
        "Datastores are GPU virtual machines"
      ],
      correct: [0, 1, 2],
      explanation: "Compute instances support interactive development, compute clusters support scalable training jobs, and real-time endpoints serve deployed models. Datastores are connections to storage, not virtual machines.",
      tip: "Separate compute resources from data access objects. Datastore is about storage connection."
    },
    {
      id: "aml-q15", type: "multi",
      question: "Which scenarios are good matches for Automated ML? (Select all that apply.)",
      options: [
        "Automatically compare classification algorithms for ticket routing",
        "Try multiple regression models for predicting prices",
        "Tune hyperparameters to optimize a chosen metric",
        "Manually draw a visual pipeline with drag-and-drop modules"
      ],
      correct: [0, 1, 2],
      explanation: "AutoML can compare algorithms and tune hyperparameters for tasks such as classification and regression. Drag-and-drop visual pipeline building points to Azure ML designer.",
      tip: "Automatic model search = AutoML. Visual pipeline authoring = designer."
    },
    {
      id: "aml-q16", type: "single",
      question: "A company wants to deploy a model so business users can request single predictions from an application as events occur. Which endpoint type is most appropriate?",
      options: ["Real-time endpoint", "Batch endpoint", "Data asset", "Datastore"],
      correct: [0],
      explanation: "Real-time endpoints support immediate predictions for online applications. Batch endpoints are for large asynchronous scoring jobs.",
      tip: "One request now, one response now = real-time endpoint."
    },
    {
      id: "aml-q17", type: "single",
      question: "A machine learning job needs to use the same registered training data version that was used last month. Which Azure ML asset helps with this repeatability?",
      options: ["Data asset", "Compute instance", "ML designer canvas only", "Speech endpoint"],
      correct: [0],
      explanation: "Data assets are versioned references to data. Using a specific data asset version helps reproduce runs and keep training data consistent.",
      tip: "Repeatable data versions = data assets."
    },
    {
      id: "aml-q18", type: "single",
      question: "A developer wants to know which learning rate and accuracy were recorded for each experiment run. Which capability should they inspect?",
      options: ["MLflow tracking", "Datastore connection string only", "Batch endpoint output only", "Azure AI Vision"],
      correct: [0],
      explanation: "MLflow tracking records run parameters such as learning rate and metrics such as accuracy, making it useful for comparing experiments.",
      tip: "Run parameters and metrics are tracking data, commonly associated with MLflow."
    },
    {
      id: "aml-q19", type: "multi",
      question: "Which deployment statements are TRUE? (Select all that apply.)",
      options: [
        "Real-time endpoints are for low-latency online predictions",
        "Batch endpoints are for asynchronous scoring of large datasets",
        "A registered model can be used as a versioned artifact for deployment",
        "Batch endpoints are the only way to get an immediate prediction for a website"
      ],
      correct: [0, 1, 2],
      explanation: "Real-time endpoints support immediate online predictions, batch endpoints support asynchronous large-scale scoring, and registered models provide versioned artifacts. Websites needing immediate predictions should use real-time endpoints, not batch endpoints.",
      tip: "Immediate = real-time. Large asynchronous = batch."
    },
    {
      id: "aml-q20", type: "single",
      question: "An analyst wants to build a model with minimal code but still visually control the data preparation, training, and scoring steps. Which Azure ML feature fits best?",
      options: ["Azure ML designer", "Automated ML only", "Model registry only", "Azure AI Search"],
      correct: [0],
      explanation: "Azure ML designer lets users visually assemble pipeline steps with drag-and-drop modules. AutoML focuses on automatically selecting and tuning models rather than visual step-by-step pipeline authoring.",
      tip: "Visual control over pipeline steps = designer."
    },
    {
      id: "aml-q21", type: "single",
      question: "A team needs to audit which data version, parameters, metrics, and model artifact produced a deployed model. Which general Azure ML capability supports this?",
      options: ["Experiment tracking and model management", "Text translation", "Facial analysis", "DNS routing"],
      correct: [0],
      explanation: "Azure ML supports tracking run history, metrics, parameters, data lineage, and registered model versions, which helps audit and reproduce model production.",
      tip: "Auditability across runs and model versions points to tracking, lineage, and model management."
    },
    {
      id: "aml-q22", type: "multi",
      question: "Which pairs are correctly matched? (Select all that apply.)",
      options: [
        "Datastore — connection to a storage location",
        "Data asset — reusable versioned reference to data",
        "Compute cluster — scalable compute for training jobs",
        "Azure ML studio — a speech-to-text model only"
      ],
      correct: [0, 1, 2],
      explanation: "Datastore, data asset, and compute cluster are correctly described. Azure ML studio is the central web interface for Azure ML, not a speech-to-text model.",
      tip: "On matching questions, eliminate definitions that turn a management tool into an AI model."
    }
  ]
});
