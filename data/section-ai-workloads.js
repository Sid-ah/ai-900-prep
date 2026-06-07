StudyHub.registerSection({
  id: "ai-workloads",
  title: "Common AI Workloads",
  domain: "AI Workloads & Responsible AI",
  weight: "15–20%",
  icon: "🧩",
  order: 1,
  summary: "AI-900 expects you to **map business scenarios to workload types**: vision, language, speech, documents, search, and generative AI. Learn the trigger words that point to each workload, then connect them to the Azure service family that usually implements it.",

  notes: [
    {
      heading: "Workload Decision Map",
      intro: "Most questions describe a goal and ask which workload or service best fits. Start with the input and desired output.",
      table: {
        headers: ["Scenario trigger", "Workload", "Common Azure service family"],
        rows: [
          ["Find objects, read text, analyze faces in images", "Computer vision", "Azure AI Vision / Face"],
          ["Understand written or spoken language", "Natural language processing", "Azure AI Language / Translator / Speech"],
          ["Extract fields from invoices, receipts, forms", "Document processing", "Azure AI Document Intelligence"],
          ["Search across many documents and enrich content", "Knowledge mining", "Azure AI Search"],
          ["Create new text, images, or code", "Generative AI", "Azure OpenAI / generative models"]
        ]
      },
      tip: "The exam usually gives the clue in plain language: images point to vision, forms point to Document Intelligence, searchable knowledge bases point to Azure AI Search, and new content points to generative AI."
    },
    {
      heading: "Computer Vision Workloads",
      points: [
        "**Image classification** assigns a label to a whole image, such as dog, receipt, product defect, or safe versus unsafe.",
        "**Object detection** locates one or more objects in an image and returns bounding boxes, such as counting cars in a traffic camera image.",
        "**OCR** extracts printed or handwritten text from images and scanned documents.",
        "**Facial analysis** can detect faces and estimate attributes; use it carefully because identity and demographic use cases have responsible AI concerns."
      ],
      tip: "If the answer needs bounding boxes, choose object detection. If it only needs one overall label for the image, choose image classification."
    },
    {
      heading: "Vision Technique Comparison",
      table: {
        headers: ["Technique", "What it returns", "Example exam scenario"],
        rows: [
          ["Image classification", "A category for the whole image", "Classify product photos as acceptable or defective"],
          ["Object detection", "Object labels plus locations", "Find each vehicle in a road image"],
          ["OCR", "Text extracted from an image", "Read serial numbers from equipment photos"],
          ["Facial analysis", "Face location or attributes", "Detect whether an image contains a face"]
        ]
      },
      callout: "Computer vision is about extracting information from images or video frames. Document processing may also use OCR, but its goal is structured business fields from forms."
    },
    {
      heading: "Natural Language Processing Workloads",
      points: [
        "**Sentiment analysis** detects positive, negative, neutral, or mixed opinion in text such as reviews or support messages.",
        "**Entity recognition** identifies things such as people, locations, dates, products, or organizations.",
        "**Key phrase extraction** summarizes the main topics in text without generating a full rewrite.",
        "**Translation** converts text between languages; **speech** workloads convert speech to text, text to speech, or translate spoken language."
      ],
      tip: "Text understanding is NLP. Audio becomes a speech workload unless the question focuses on analyzing the transcript after speech-to-text."
    },
    {
      heading: "NLP and Speech Quick Match",
      table: {
        headers: ["Need", "Best match", "Output"],
        rows: [
          ["Determine if reviews are happy or unhappy", "Sentiment analysis", "Opinion score or label"],
          ["Find company names and dates in text", "Named entity recognition", "Entities and categories"],
          ["List the main topics in comments", "Key phrase extraction", "Important phrases"],
          ["Convert English text to French", "Translation", "Translated text"],
          ["Caption a meeting from audio", "Speech to text", "Transcript"]
        ]
      },
      tip: "Do not overthink NLP scenarios. Match the verb: detect opinion, identify entities, extract phrases, translate language, or transcribe speech."
    },
    {
      heading: "Document Processing with Azure AI Document Intelligence",
      points: [
        "Document processing extracts **structured fields** from documents, not just raw text. Examples include vendor name, invoice total, receipt date, and form selection values.",
        "Azure AI Document Intelligence includes prebuilt models for common documents such as invoices, receipts, identity documents, and business cards.",
        "Use custom models when your organization has its own form layout and needs repeated field extraction from similar documents.",
        "OCR is often part of the pipeline, but the exam answer is Document Intelligence when the requirement mentions fields, forms, receipts, or invoices."
      ],
      tip: "Raw text from an image = OCR. Named fields from business documents = Azure AI Document Intelligence."
    },
    {
      heading: "Knowledge Mining with Azure AI Search",
      points: [
        "Knowledge mining uses AI to extract information from large collections of content so users can search, explore, and find answers.",
        "Azure AI Search can index documents and enrich them with skills such as OCR, key phrase extraction, language detection, and entity recognition.",
        "Common scenario: make PDFs, images, and documents searchable by employees or customers.",
        "The goal is discovery over a content corpus, not training a predictive machine learning model."
      ],
      table: {
        headers: ["Scenario", "Best fit"],
        rows: [
          ["Search thousands of PDFs with AI-extracted metadata", "Knowledge mining with Azure AI Search"],
          ["Extract totals from invoices into a database", "Document processing"],
          ["Classify a single image as a product type", "Computer vision"],
          ["Summarize or generate a new answer", "Generative AI"]
        ]
      },
      tip: "Searchable repository, index, enrichment, or knowledge base are strong Azure AI Search clues."
    },
    {
      heading: "Generative AI Workloads",
      points: [
        "Generative AI creates **new content** such as text, images, code, summaries, emails, chat responses, or drafts.",
        "Large language models use prompts to generate language-based responses and can support chatbots, summarization, rewriting, and code assistance.",
        "Image generation creates new images from natural-language prompts; code generation assists with writing or explaining code.",
        "Generative AI can produce inaccurate or inappropriate content, so pair it with responsible AI practices such as content filters, grounding, and human review."
      ],
      tip: "If the solution creates something new rather than only classifying, extracting, or searching existing content, think generative AI."
    },
    {
      heading: "Exam skills mapping",
      intro: "This section maps to the official objective **Identify features of common AI workloads**:",
      points: [
        "Identify **computer vision** workloads, including image classification, object detection, OCR, and facial analysis.",
        "Identify **natural language processing** workloads, including sentiment, entities, key phrases, translation, and speech scenarios.",
        "Identify **document processing** workloads with Azure AI Document Intelligence for forms, invoices, and receipts.",
        "Identify **knowledge mining** workloads that use Azure AI Search to index and enrich content.",
        "Identify **generative AI** workloads that create text, images, code, and other content."
      ]
    }
  ],

  flashcards: [
    { front: "What is the main exam skill for common AI workloads?", back: "Map the scenario to the workload: images = vision, language = NLP or speech, forms = Document Intelligence, searchable content = Azure AI Search, new content = generative AI." },
    { front: "Image classification vs object detection", back: "Image classification labels the whole image. Object detection identifies objects and their locations with bounding boxes." },
    { front: "Which vision technique extracts text from images?", back: "**OCR** extracts printed or handwritten text from images, scans, and photos." },
    { front: "A camera image must identify and count each car. Which workload?", back: "**Object detection** because the solution must locate multiple objects, not just label the image." },
    { front: "A photo must be labeled as cat, dog, or bird. Which workload?", back: "**Image classification** because the model assigns a category to the whole image." },
    { front: "A solution reads serial numbers from equipment photos. Which technique?", back: "**OCR** because the goal is extracting text from an image." },
    { front: "A support system detects whether comments are positive or negative. Which NLP feature?", back: "**Sentiment analysis** detects opinion or emotion in text." },
    { front: "A text analytics solution finds names, places, dates, and organizations. Which feature?", back: "**Named entity recognition** identifies entities and their categories in text." },
    { front: "A tool lists the main topics in survey responses. Which NLP feature?", back: "**Key phrase extraction** returns important phrases that summarize the text topics." },
    { front: "Text must be converted from Spanish to English. Which workload?", back: "**Translation**, an NLP language workload." },
    { front: "Audio from a meeting must become captions. Which workload?", back: "**Speech to text** converts spoken audio into a transcript or captions." },
    { front: "What does Azure AI Document Intelligence do?", back: "Extracts structured data from documents such as forms, invoices, receipts, IDs, and business cards." },
    { front: "OCR vs Document Intelligence", back: "OCR returns raw text. Document Intelligence returns structured fields such as invoice total, vendor, receipt date, or form values." },
    { front: "Which service family supports knowledge mining?", back: "**Azure AI Search** indexes and enriches large content collections so users can search them." },
    { front: "What is a knowledge mining scenario?", back: "Making many documents, images, or PDFs searchable with AI-extracted metadata, entities, key phrases, or OCR text." },
    { front: "What is generative AI?", back: "AI that creates new content, such as text, images, code, summaries, or chat responses." },
    { front: "A chatbot drafts customer email replies. Which workload?", back: "**Generative AI** because it creates new text." },
    { front: "A model creates an image from a text prompt. Which workload?", back: "**Generative AI** for image generation." },
    { front: "Which workload is best for extracting invoice totals at scale?", back: "**Document processing** with Azure AI Document Intelligence." },
    { front: "Which workload is best for employee search across manuals and PDFs?", back: "**Knowledge mining** with Azure AI Search." }
  ],

  questions: [
    {
      id: "awl-q1", type: "single",
      question: "A retailer wants to label each product photo as shoes, shirt, or jacket. Which AI workload fits best?",
      options: ["Object detection", "Image classification", "Document processing", "Knowledge mining"],
      correct: [1],
      explanation: "The goal is to assign one category to the whole image, which is image classification. Object detection would be needed if the system had to locate multiple items inside the image.",
      tip: "Whole-image label = image classification. Locations or bounding boxes = object detection."
    },
    {
      id: "awl-q2", type: "single",
      question: "A city traffic system must identify every bus and car in a camera image and draw boxes around them. Which technique should it use?",
      options: ["Image classification", "Object detection", "Sentiment analysis", "Translation"],
      correct: [1],
      explanation: "Object detection identifies individual objects and their positions in an image, often returning bounding boxes. Image classification would only assign an overall label to the image.",
      tip: "Bounding boxes are the clearest clue for object detection."
    },
    {
      id: "awl-q3", type: "single",
      question: "A mobile app scans a restaurant menu photo and extracts the printed item names. Which workload is being used?",
      options: ["OCR", "Entity recognition", "Clustering", "Generative AI"],
      correct: [0],
      explanation: "OCR extracts printed or handwritten text from images. The scenario is not creating content or grouping data; it is reading text from a photo.",
      tip: "Text inside an image points to OCR."
    },
    {
      id: "awl-q4", type: "single",
      question: "A customer service dashboard marks each incoming review as positive, negative, neutral, or mixed. Which NLP feature is this?",
      options: ["Key phrase extraction", "Sentiment analysis", "Speech synthesis", "Object detection"],
      correct: [1],
      explanation: "Sentiment analysis determines the opinion expressed in text, such as positive or negative. Key phrase extraction would return important terms instead of the emotional tone.",
      tip: "Opinion or emotion labels in text = sentiment analysis."
    },
    {
      id: "awl-q5", type: "single",
      question: "A legal team wants to find company names, people, and dates in contracts. Which NLP capability should they use?",
      options: ["Named entity recognition", "Image classification", "Text to speech", "Regression"],
      correct: [0],
      explanation: "Named entity recognition identifies entities such as people, organizations, locations, dates, and products in text. It is a language understanding workload.",
      tip: "Names of people, places, dates, and organizations are entities."
    },
    {
      id: "awl-q6", type: "single",
      question: "A survey tool needs to list the main topics mentioned in thousands of open-ended responses. Which feature is most appropriate?",
      options: ["Object detection", "Key phrase extraction", "OCR", "Facial analysis"],
      correct: [1],
      explanation: "Key phrase extraction identifies important phrases that summarize the main topics in text. It does not translate, classify images, or analyze faces.",
      tip: "Main topics or important terms in text = key phrase extraction."
    },
    {
      id: "awl-q7", type: "single",
      question: "A call center wants live captions for spoken customer calls. Which workload is the direct match?",
      options: ["Speech to text", "Text to speech", "Document Intelligence", "Knowledge mining"],
      correct: [0],
      explanation: "Speech to text converts audio into text, which can be displayed as captions or transcripts. Text to speech would create spoken audio from written text.",
      tip: "Audio in, written transcript out = speech to text."
    },
    {
      id: "awl-q8", type: "single",
      question: "An accessibility feature reads written instructions aloud to a user. Which workload is this?",
      options: ["Speech to text", "Text to speech", "Sentiment analysis", "Object detection"],
      correct: [1],
      explanation: "Text to speech converts written text into spoken audio. It is a speech workload, not a text analytics workload.",
      tip: "Written text in, spoken audio out = text to speech."
    },
    {
      id: "awl-q9", type: "single",
      question: "A global website needs to convert support articles from English into French and German. Which AI workload fits best?",
      options: ["Translation", "Regression", "Object detection", "Facial analysis"],
      correct: [0],
      explanation: "Translation converts text from one language to another. This is a natural language processing workload.",
      tip: "Language conversion is translation."
    },
    {
      id: "awl-q10", type: "single",
      question: "An accounting department wants to extract vendor, invoice number, due date, and total amount from PDF invoices. Which service is the best fit?",
      options: ["Azure AI Document Intelligence", "Azure AI Speech", "Azure AI Translator", "Azure AI Vision image classification"],
      correct: [0],
      explanation: "Azure AI Document Intelligence extracts structured fields from business documents such as invoices and receipts. OCR alone would return text, but the requirement is named fields.",
      tip: "Invoices, receipts, forms, and structured fields point to Document Intelligence."
    },
    {
      id: "awl-q11", type: "single",
      question: "A museum wants visitors to search across thousands of scanned letters, photos, and PDFs using AI-extracted text and metadata. Which workload is this?",
      options: ["Knowledge mining", "Object detection only", "Regression", "Speech synthesis"],
      correct: [0],
      explanation: "Knowledge mining uses AI enrichment and indexing to make large content collections searchable. Azure AI Search is commonly used for this scenario.",
      tip: "Search across many enriched documents = knowledge mining."
    },
    {
      id: "awl-q12", type: "single",
      question: "A marketing assistant drafts new social media posts from a short prompt. Which workload category is this?",
      options: ["Generative AI", "OCR", "Clustering", "Document processing"],
      correct: [0],
      explanation: "Generative AI creates new content from prompts, including text such as social media posts. OCR and document processing extract information from existing content.",
      tip: "Creating new text, images, or code = generative AI."
    },
    {
      id: "awl-q13", type: "multi",
      question: "Which scenarios are computer vision workloads? (Select all that apply.)",
      options: [
        "Classifying a product image as damaged or acceptable",
        "Detecting each pedestrian in a video frame",
        "Extracting text from a scanned sign",
        "Translating a paragraph from English to Italian"
      ],
      correct: [0, 1, 2],
      explanation: "Image classification, object detection, and OCR all process visual input. Translation is a language workload, not computer vision.",
      tip: "Computer vision starts with images or video frames. Translation starts with language."
    },
    {
      id: "awl-q14", type: "multi",
      question: "Which features are natural language or speech workloads? (Select all that apply.)",
      options: [
        "Detecting sentiment in customer reviews",
        "Extracting key phrases from support tickets",
        "Converting spoken audio to text",
        "Finding vehicles in a road image"
      ],
      correct: [0, 1, 2],
      explanation: "Sentiment analysis and key phrase extraction are NLP features, and speech to text is a speech workload. Finding vehicles in an image is object detection in computer vision.",
      tip: "Reviews, tickets, and audio transcripts are language or speech clues; image objects are vision clues."
    },
    {
      id: "awl-q15", type: "multi",
      question: "Which scenarios are best matched to Azure AI Document Intelligence? (Select all that apply.)",
      options: [
        "Extract totals and dates from receipts",
        "Read fields from standardized insurance forms",
        "Pull vendor names and amounts from invoices",
        "Generate a new product description from a prompt"
      ],
      correct: [0, 1, 2],
      explanation: "Receipts, forms, and invoices are classic document processing scenarios for Azure AI Document Intelligence. Generating new text is a generative AI workload.",
      tip: "Structured extraction from business documents = Document Intelligence."
    },
    {
      id: "awl-q16", type: "single",
      question: "A developer wants an AI tool to suggest code snippets from natural-language instructions. Which workload does this represent?",
      options: ["Generative AI", "Image classification", "Named entity recognition", "Knowledge mining"],
      correct: [0],
      explanation: "Code generation is a generative AI workload because the model creates new code based on a prompt. It is not simply searching or extracting existing text.",
      tip: "Code generation belongs with text and image generation under generative AI."
    },
    {
      id: "awl-q17", type: "single",
      question: "A company wants to detect whether uploaded profile photos contain a human face. Which workload is the closest match?",
      options: ["Facial analysis", "Translation", "Key phrase extraction", "Regression"],
      correct: [0],
      explanation: "Facial analysis detects and analyzes faces in images. The input is a photo, and the required output is face-related information.",
      tip: "Face detection or face attributes in an image point to facial analysis."
    },
    {
      id: "awl-q18", type: "single",
      question: "A support portal searches manuals and returns relevant passages after extracting entities and key phrases during indexing. Which Azure service family is most associated with this?",
      options: ["Azure AI Search", "Azure AI Speech", "Azure AI Document Intelligence only", "Azure Machine Learning designer"],
      correct: [0],
      explanation: "Azure AI Search supports knowledge mining by indexing content and enriching it with AI skills such as entity recognition and key phrase extraction.",
      tip: "Indexing plus search plus AI enrichment = Azure AI Search."
    },
    {
      id: "awl-q19", type: "single",
      question: "A receipt scanner needs to identify merchant name, transaction date, tax, and total. Which workload should you choose?",
      options: ["Document processing", "Sentiment analysis", "Object detection", "Translation"],
      correct: [0],
      explanation: "The requirement is structured field extraction from receipts, which is a document processing workload. Azure AI Document Intelligence provides prebuilt receipt capabilities.",
      tip: "Receipts and invoices are high-confidence document processing clues."
    },
    {
      id: "awl-q20", type: "single",
      question: "A video app automatically creates a written transcript from a recorded interview. Which workload is this?",
      options: ["Speech to text", "Text to speech", "OCR", "Image generation"],
      correct: [0],
      explanation: "Speech to text converts spoken audio into written text. OCR would extract text from images, not audio.",
      tip: "Audio recording to transcript = speech to text, not OCR."
    },
    {
      id: "awl-q21", type: "multi",
      question: "Which statements correctly distinguish common workloads? (Select all that apply.)",
      options: [
        "OCR extracts text from images or scanned pages",
        "Object detection returns locations for detected objects",
        "Generative AI only classifies existing images and never creates content",
        "Knowledge mining helps users search enriched content collections"
      ],
      correct: [0, 1, 3],
      explanation: "OCR, object detection, and knowledge mining are described correctly. Generative AI creates new content, so the statement that it never creates content is false.",
      tip: "In multi-select, eliminate statements that contradict the core definition of a workload."
    },
    {
      id: "awl-q22", type: "single",
      question: "A product team wants AI to write a short summary of a long policy document. Which workload is the closest fit?",
      options: ["Generative AI", "Facial analysis", "Object detection", "Speech synthesis"],
      correct: [0],
      explanation: "Summarization uses generative AI to create a condensed version of existing text. It is still generating new text as output.",
      tip: "Summaries, drafts, rewrites, chat answers, and code suggestions are common generative AI scenarios."
    }
  ]
});
