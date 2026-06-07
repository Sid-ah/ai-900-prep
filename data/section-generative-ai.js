StudyHub.registerSection({
  id: "generative-ai",
  title: "Generative AI & Azure OpenAI",
  domain: "Generative AI",
  weight: "20–25%",
  icon: "✨",
  order: 1,
  summary: "Generative AI creates **new content** such as text, images, code, and audio. AI-900 focuses on recognizing core concepts like **LLMs**, tokens, embeddings, prompts, grounding/RAG, and responsible AI safeguards — and on choosing between **Azure OpenAI Service**, **Azure AI Foundry**, and the **model catalog**.",

  notes: [
    {
      heading: "Generative AI in one picture",
      intro: "Generative AI is a branch of AI that creates new content. The exam often contrasts it with predictive, classification, and vision workloads that analyze existing content.",
      table: {
        headers: ["Workload", "What it does", "Example exam trigger"],
        rows: [
          ["**Generative AI**", "Creates new text, images, code, audio, or summaries", "write an email, create an image, generate code, draft a report"],
          ["**Classification**", "Assigns a label to existing data", "is this review positive or negative? is this email spam?"],
          ["**Prediction/regression**", "Estimates a future or numeric value", "forecast sales, predict a price, estimate demand"],
          ["**Computer vision**", "Analyzes images or video", "detect objects, read text from an image, classify a photo"]
        ]
      },
      points: [
        "Generative AI does not simply retrieve an answer from a database; it generates a response based on patterns learned during training and the prompt context it receives.",
        "Common outputs include natural-language responses, summaries, translations, source code, images, and transcribed or generated audio.",
        "Because outputs are generated, they can be fluent but incorrect. This is why grounding, evaluation, content filters, and responsible AI controls are tested heavily."
      ],
      tip: "If the scenario says **create**, **draft**, **generate**, **rewrite**, **summarize**, or **chat**, think generative AI. If it says classify, detect, or predict a numeric value, it is usually another AI workload."
    },
    {
      heading: "Models: LLMs, SLMs, transformers, and tokens",
      intro: "Modern text-generating systems are usually based on transformer models that process tokens and predict likely next tokens.",
      table: {
        headers: ["Concept", "Meaning", "Exam distinction"],
        rows: [
          ["**LLM**", "Large Language Model trained on very large text/code data", "general reasoning, chat, summarization, code generation"],
          ["**SLM**", "Small Language Model with fewer parameters and lower resource needs", "narrow tasks, lower latency/cost, edge or constrained use cases"],
          ["**Transformer**", "Neural network architecture that uses attention to understand token relationships", "basis for many modern generative AI language models"],
          ["**Token**", "A chunk of text such as a word part, word, punctuation mark, or symbol", "models read and generate tokens, not whole documents at once"],
          ["**Next-token prediction**", "The model predicts the most likely next token from the prompt and prior tokens", "why generated text is probabilistic and may vary between runs"]
        ]
      },
      points: [
        "Tokenization converts input text into tokens. The model processes these tokens, then generates output one token at a time.",
        "A larger model can offer broader capabilities but may cost more and respond more slowly. A smaller model may be better when the task is focused and efficiency matters.",
        "The model's context window limits how many tokens from prompts, retrieved content, and conversation history can be considered at once."
      ],
      tip: "LLM vs SLM is mostly a **capability/cost/latency** tradeoff at AI-900 level. Transformer, tokenization, and next-token prediction are the key mechanics to recognize."
    },
    {
      heading: "Embeddings, grounding, and RAG",
      intro: "Generative models are stronger when connected to relevant, trusted data. AI-900 expects you to know the difference between embeddings, grounding, and Retrieval Augmented Generation.",
      table: {
        headers: ["Term", "What it is", "When to choose it"],
        rows: [
          ["**Embedding**", "A numeric vector that represents the meaning of text, images, or other content", "semantic search, similarity matching, finding relevant documents"],
          ["**Grounding**", "Providing relevant factual context to the prompt so the model answers from that context", "reduce hallucinations, answer from company data"],
          ["**RAG**", "Retrieval Augmented Generation: retrieve relevant content, add it to the prompt, then generate an answer", "use your own changing knowledge base without retraining the model"],
          ["**Fine-tuning**", "Training a model further on examples to adjust behavior or task performance", "specialized style or task patterns; not the first choice for fresh facts"]
        ]
      },
      points: [
        "A typical RAG flow: user asks a question → create/search embeddings → retrieve relevant documents → add them as context → generate a grounded answer.",
        "RAG is usually preferred when the answer must use current or private organizational content because you can update the knowledge source without retraining the model.",
        "Fine-tuning changes model behavior or improves a specialized task pattern, but it is not the simplest way to inject frequently changing facts."
      ],
      tip: "Company documents, policies, product manuals, and frequently changing data → **RAG/grounding**. Changing the model's response style or task behavior from examples → **fine-tuning**."
    },
    {
      heading: "Prompts, system messages, and prompt engineering",
      intro: "Prompt engineering means designing instructions and context so the model produces useful, safe, and relevant output.",
      table: {
        headers: ["Prompt element", "Purpose", "Example trigger"],
        rows: [
          ["**User prompt**", "The user's request or question", "summarize this article, write a job description"],
          ["**System message / metaprompt**", "Sets role, scope, tone, rules, and boundaries for the assistant", "only answer from provided sources; respond as a support agent"],
          ["**Grounding context**", "Relevant data added to the prompt", "use these policy documents to answer"],
          ["**Few-shot examples**", "Examples of desired input/output format", "return answers in this exact JSON-like structure"],
          ["**Content filter**", "Safety system that detects and blocks harmful prompt or completion content", "block hate, sexual, violence, or self-harm content"]
        ]
      },
      points: [
        "Good prompts are specific about the task, expected format, tone, constraints, and source material.",
        "System messages are not the same as content filters. A system message guides behavior; a content filter evaluates harmful categories and can block content.",
        "Grounding can be added inside the prompt directly or through a retrieval pattern such as RAG."
      ],
      tip: "Scope/persona/format/tone → **system message**. Blocking harmful content categories → **content filter**. Supplying facts from your data → **grounding/RAG**."
    },
    {
      heading: "Common generative AI scenarios",
      intro: "AI-900 questions are often simple scenario-recognition items. Match the requested output to the generative capability.",
      table: {
        headers: ["Scenario", "Generative AI capability", "Azure clue"],
        rows: [
          ["Chatbot or copilot answers questions in natural language", "Chat completion / conversational generation", "GPT models in Azure OpenAI; build/test in Azure AI Foundry"],
          ["Create marketing copy, emails, reports, or lesson plans", "Text generation and rewriting", "prompt engineering and grounded content"],
          ["Condense a long document into key points", "Summarization", "LLM with document context"],
          ["Generate or explain source code", "Code generation", "GPT model with developer prompt"],
          ["Translate or rewrite text for another audience", "Language generation and transformation", "LLM language capability"],
          ["Create an image from a text description", "Image generation", "DALL·E"],
          ["Convert speech to text", "Audio transcription", "Whisper"]
        ]
      },
      tip: "A **copilot** is a generative AI application that assists a user in a workflow. Microsoft Copilot, GitHub Copilot, and custom copilots all use generative AI patterns."
    },
    {
      heading: "Azure OpenAI Service",
      intro: "Azure OpenAI Service provides access to powerful OpenAI models through Azure, with Azure security, compliance, networking, and identity integration.",
      table: {
        headers: ["Capability", "Model/service family", "Typical use"],
        rows: [
          ["Text chat and completions", "GPT models", "chatbots, copilots, summarization, content creation, code help"],
          ["Image generation", "DALL·E", "create images from natural-language prompts"],
          ["Embeddings", "Embedding models", "semantic search, similarity, RAG retrieval"],
          ["Speech transcription/translation", "Whisper", "convert audio speech to text"],
          ["Enterprise controls", "Azure platform", "identity, private networking, monitoring, regional deployment, compliance"]
        ]
      },
      points: [
        "Azure OpenAI is different from the public OpenAI consumer service because it is delivered as an Azure resource and integrates with Azure enterprise governance and security.",
        "You deploy or select model deployments in Azure, then applications call those deployments for chat, image, embedding, or audio workloads.",
        "For exam purposes, Azure OpenAI is the Azure service to choose when the requirement is access to OpenAI models such as GPT, DALL·E, embeddings, or Whisper."
      ],
      tip: "Need GPT/DALL·E/embeddings/Whisper through Azure enterprise controls → **Azure OpenAI Service**. Need a broader app-building portal and model catalog → **Azure AI Foundry**."
    },
    {
      heading: "Azure AI Foundry and the model catalog",
      intro: "Azure AI Foundry, formerly Azure AI Studio, is the platform experience for building, testing, evaluating, and deploying generative AI applications.",
      table: {
        headers: ["Azure feature", "What it is", "Choose it when..."],
        rows: [
          ["**Azure AI Foundry**", "End-to-end platform/portal for generative AI app development", "you need to build, test, evaluate, deploy, or manage a generative AI app"],
          ["**Playground**", "Interactive place to try prompts and model settings", "you need to experiment with prompts before coding"],
          ["**Prompt flow**", "Tooling to orchestrate prompts, retrieval, evaluation, and app flows", "you need repeatable prompt workflows and evaluation"],
          ["**Model catalog**", "Catalog of foundation models from OpenAI, Microsoft, Meta Llama, Mistral, Hugging Face, and others", "you need to compare or select a foundation model"],
          ["**Azure OpenAI Service**", "Azure service exposing OpenAI models", "you specifically need GPT, DALL·E, embeddings, or Whisper on Azure"]
        ]
      },
      points: [
        "The model catalog is not a single model. It is the place to discover, compare, and select many foundation models for different tasks and deployment options.",
        "Foundry can be used with Azure OpenAI models and with other catalog models. It is broader than Azure OpenAI Service alone.",
        "Microsoft Copilot family products are examples of generative AI applications; Azure AI Foundry helps organizations build their own similar experiences."
      ],
      tip: "Foundry = **build and manage apps**. Model catalog = **choose a model**. Azure OpenAI = **use OpenAI models on Azure**."
    },
    {
      heading: "Responsible AI for generative AI",
      intro: "Generative AI needs extra safeguards because it can produce harmful, biased, or confident-but-wrong output.",
      table: {
        headers: ["Risk or control", "Meaning", "Exam trigger"],
        rows: [
          ["**Hallucination**", "A fluent response that is inaccurate or unsupported", "confident but wrong answer"],
          ["**Harmful content**", "Output involving hate, sexual, violence, self-harm, or other unsafe categories", "block offensive or unsafe responses"],
          ["**Content filters**", "Safety systems that detect and block harmful prompts or completions", "filter hate/sexual/violence/self-harm"],
          ["**Grounding/RAG**", "Add relevant trusted information before generation", "reduce hallucinations using company data"],
          ["**Identify → Measure → Mitigate → Operate**", "Microsoft process for managing harms", "responsible AI lifecycle for generative AI apps"]
        ]
      },
      points: [
        "Responsible generative AI includes testing prompts, red-teaming, measuring harmful outputs, applying mitigations, monitoring, and giving users appropriate disclosures.",
        "Mitigations can happen at several layers: model choice, system message, grounding data, content filters, user experience, human oversight, and operational monitoring.",
        "Content filters are important, but they do not guarantee factual accuracy. Use grounding, evaluation, and disclosure to manage hallucination risk."
      ],
      tip: "Remember the process order: **Identify → Measure → Mitigate → Operate**. Blocking harm = content filters; reducing unsupported answers = grounding/RAG plus evaluation."
    },
    {
      heading: "Exam skills mapping",
      intro: "This section maps to the official AI-900 objective **Describe features of generative AI workloads** and the Generative AI domain:",
      points: [
        "Identify features of generative AI solutions: what generative AI is, how it differs from other AI, LLMs, SLMs, transformers, tokens, tokenization, embeddings, next-token prediction, common scenarios, prompts, system messages, grounding, RAG, fine-tuning, and responsible AI risks/controls.",
        "Identify generative AI services and capabilities in Microsoft Azure: Azure OpenAI Service, GPT models, DALL·E, embeddings, Whisper, Azure AI Foundry, playground, prompt flow, model catalog, foundation models from multiple providers, and Microsoft Copilot family awareness.",
        "Distinguish common exam pairs: Azure OpenAI vs Azure AI Foundry vs model catalog; RAG vs fine-tuning; system message vs content filter; LLM vs SLM."
      ]
    }
  ],

  flashcards: [
    { front: "What is generative AI?", back: "AI that **creates new content** such as text, images, code, audio, summaries, or translations based on patterns learned from data and prompt context." },
    { front: "How is generative AI different from classification?", back: "Generative AI creates new output. Classification assigns a label to existing input, such as positive/negative or spam/not spam." },
    { front: "What is an LLM?", back: "A **Large Language Model** trained on large amounts of text/code to generate and transform language for chat, summarization, code, and reasoning tasks." },
    { front: "What is an SLM?", back: "A **Small Language Model** with fewer parameters and lower resource needs, often used for focused tasks where cost, latency, or deployment constraints matter." },
    { front: "What architecture underpins many modern generative language models?", back: "The **transformer** architecture, which uses attention mechanisms to model relationships between tokens." },
    { front: "What is a token?", back: "A token is a chunk of text such as a word part, word, punctuation mark, or symbol. Models process prompts and generate output as tokens." },
    { front: "What does next-token prediction mean?", back: "The model predicts the most likely next token based on the prompt and the tokens already generated, then repeats the process." },
    { front: "What is an embedding?", back: "A numeric vector that represents the semantic meaning of content. Embeddings are used for similarity search and RAG retrieval." },
    { front: "What is grounding?", back: "Providing relevant, trusted context to a generative model so the response is based on that information rather than only on the model's learned patterns." },
    { front: "What is RAG?", back: "**Retrieval Augmented Generation**: retrieve relevant information from a data source, add it to the prompt, and generate a grounded answer." },
    { front: "RAG vs fine-tuning — one-line rule", back: "Use **RAG** to answer from current or private data. Use **fine-tuning** to adapt model behavior, style, or task performance from examples." },
    { front: "What is prompt engineering?", back: "Designing prompts, instructions, examples, and context to guide a model toward accurate, useful, and safe output." },
    { front: "What does a system message or metaprompt do?", back: "It sets the assistant's role, tone, scope, rules, and constraints before user prompts are processed." },
    { front: "System message vs content filter", back: "System message guides behavior and format. **Content filter** detects and blocks harmful prompt or completion content categories." },
    { front: "Which Azure service provides GPT, DALL·E, embeddings, and Whisper through Azure?", back: "**Azure OpenAI Service**." },
    { front: "What does DALL·E do?", back: "Generates images from natural-language prompts." },
    { front: "What does Whisper do?", back: "Transcribes or translates speech audio into text." },
    { front: "What are embeddings used for in Azure OpenAI solutions?", back: "Semantic similarity, search, clustering, and retrieval of relevant content for RAG." },
    { front: "How is Azure OpenAI different from the public OpenAI service?", back: "Azure OpenAI exposes OpenAI models as Azure resources with enterprise security, compliance, identity, networking, monitoring, and regional deployment controls." },
    { front: "What is Azure AI Foundry?", back: "The Azure platform experience for building, testing, evaluating, deploying, and managing generative AI applications. It was formerly Azure AI Studio." },
    { front: "What is the Azure AI Foundry model catalog?", back: "A catalog for discovering and choosing foundation models from providers such as OpenAI, Microsoft, Meta Llama, Mistral, Hugging Face, and others." },
    { front: "What is the Azure AI Foundry playground?", back: "An interactive environment for trying models, prompts, system messages, and settings before building an application." },
    { front: "What is prompt flow used for?", back: "Creating repeatable workflows that connect prompts, tools, retrieval, evaluation, and deployment steps for generative AI apps." },
    { front: "What is a hallucination?", back: "A generated response that sounds confident and fluent but is false, unsupported, or fabricated." },
    { front: "Name the four-stage process for managing generative AI harms.", back: "**Identify → Measure → Mitigate → Operate**." },
    { front: "What is a Microsoft Copilot in AI-900 terms?", back: "A generative AI application that assists users in a workflow, often through natural-language chat, content generation, summarization, or task automation." }
  ],

  questions: [
    {
      id: "gai-q1", type: "single",
      question: "A marketing team wants an AI system to draft social-media posts and rewrite product descriptions in different tones. Which type of AI workload is this?",
      options: ["Generative AI", "Classification", "Regression", "Object detection"],
      correct: [0],
      explanation: "Drafting and rewriting text are content creation tasks. Generative AI creates new content, while classification labels data, regression predicts numeric values, and object detection analyzes images.",
      tip: "Trigger words like draft, write, rewrite, create, and generate point to generative AI."
    },
    {
      id: "gai-q2", type: "single",
      question: "A support tool reads a customer message and labels it as Billing, Technical, or Sales. Why is this NOT primarily a generative AI scenario?",
      options: ["It assigns a category to existing text", "It creates a new image", "It generates source code", "It summarizes a long document"],
      correct: [0],
      explanation: "Assigning one of several labels is classification. Generative AI would create new content such as a response, summary, image, or code sample.",
      tip: "If the output is a fixed label, think classification. If the output is new content, think generative AI."
    },
    {
      id: "gai-q3", type: "single",
      question: "Which statement best describes how a text-generating language model produces an answer?",
      options: ["It predicts likely next tokens based on the prompt and previous tokens", "It always retrieves a stored sentence from a database", "It sorts database rows alphabetically", "It assigns each image a bounding box"],
      correct: [0],
      explanation: "Language models generate text by processing tokens and repeatedly predicting likely next tokens. They may use retrieved context, but generation is not simply returning a stored database sentence.",
      tip: "Tokens and next-token prediction are core mechanics for LLM questions."
    },
    {
      id: "gai-q4", type: "single",
      question: "An app must run a focused text-classification and short-response task with low latency and lower compute cost. Which model type might be preferred?",
      options: ["Small Language Model (SLM)", "The largest available LLM regardless of cost", "DALL·E", "A content filter"],
      correct: [0],
      explanation: "An SLM can be appropriate for focused language tasks where lower latency, lower cost, or smaller deployment requirements matter. DALL·E is for image generation, and a content filter is a safety control.",
      tip: "SLM clues: focused task, constrained resources, lower latency, lower cost. LLM clues: broad general language capability."
    },
    {
      id: "gai-q5", type: "single",
      question: "What is tokenization in a generative AI solution?",
      options: ["Breaking input text into chunks the model can process", "Encrypting a database connection", "Approving access with a security token", "Blocking harmful content"],
      correct: [0],
      explanation: "Tokenization converts text into tokens such as word parts, words, punctuation, or symbols. These are the units language models process and generate.",
      tip: "Do not confuse model tokens with authentication tokens. In generative AI, tokens are text chunks."
    },
    {
      id: "gai-q6", type: "single",
      question: "A company wants users to ask questions over internal HR policies that change every month. The model should answer using those current documents without retraining. What pattern should be used?",
      options: ["Retrieval Augmented Generation (RAG)", "Image generation with DALL·E", "A public chatbot with no grounding", "Regression"],
      correct: [0],
      explanation: "RAG retrieves relevant current documents and adds them as grounding context to the prompt. This is better than retraining whenever policies change.",
      tip: "Current/private company knowledge base = RAG and grounding."
    },
    {
      id: "gai-q7", type: "multi",
      question: "Which statements about embeddings are correct? (Select all that apply.)",
      options: [
        "They represent content as numeric vectors",
        "They can support semantic similarity search",
        "They are used to retrieve relevant content for RAG",
        "They are only used to create photorealistic images"
      ],
      correct: [0, 1, 2],
      explanation: "Embeddings are vector representations of meaning. They are commonly used for semantic similarity search and retrieval in RAG solutions. They are not limited to image generation.",
      tip: "Associate embeddings with meaning, vectors, semantic search, similarity, and retrieval."
    },
    {
      id: "gai-q8", type: "single",
      question: "A developer wants a chatbot to always respond as a polite support agent, refuse topics outside product support, and format answers as numbered steps. What should be configured?",
      options: ["A system message or metaprompt", "A content filter only", "A regression model", "DALL·E"],
      correct: [0],
      explanation: "A system message or metaprompt sets role, tone, scope, behavior, and formatting rules. A content filter blocks harmful categories but does not define the assistant persona or answer format.",
      tip: "Persona, tone, scope, and format = system message. Harm blocking = content filter."
    },
    {
      id: "gai-q9", type: "single",
      question: "A generated answer is fluent and confident but cites a policy that does not exist. What is this called?",
      options: ["Hallucination", "Tokenization", "Fine-tuning", "Object detection"],
      correct: [0],
      explanation: "A hallucination is a generated response that appears plausible but is false, fabricated, or unsupported by the available evidence.",
      tip: "Confident but wrong or fabricated output = hallucination."
    },
    {
      id: "gai-q10", type: "single",
      question: "A team needs to reduce hallucinations by forcing answers to be based on retrieved product manuals. Which concept describes this?",
      options: ["Grounding", "Clustering", "DALL·E prompting", "Speech transcription"],
      correct: [0],
      explanation: "Grounding provides relevant trusted context, such as product manual excerpts, so the model can answer from that information instead of relying only on learned patterns.",
      tip: "Grounding means supplying factual context. RAG is a common way to do it."
    },
    {
      id: "gai-q11", type: "single",
      question: "A retailer wants to generate product images from natural-language descriptions such as 'a red hiking backpack on a mountain trail'. Which Azure OpenAI capability should be used?",
      options: ["DALL·E", "Embeddings", "Whisper", "Content filters"],
      correct: [0],
      explanation: "DALL·E is the image-generation model family used to create images from text prompts. Embeddings support similarity search, Whisper handles speech, and content filters handle safety.",
      tip: "Text-to-image generation = DALL·E."
    },
    {
      id: "gai-q12", type: "single",
      question: "A call center wants to convert recorded customer calls into text so they can be summarized later. Which Azure OpenAI model capability is most relevant?",
      options: ["Whisper", "DALL·E", "Embedding similarity", "Model catalog filtering"],
      correct: [0],
      explanation: "Whisper is used for speech transcription and translation. After audio is converted to text, an LLM can summarize it.",
      tip: "Speech audio to text = Whisper. Text to image = DALL·E."
    },
    {
      id: "gai-q13", type: "multi",
      question: "Which are common generative AI scenarios? (Select all that apply.)",
      options: [
        "Summarizing a long contract into key points",
        "Generating source code from a natural-language request",
        "Creating an image from a text prompt",
        "Measuring CPU utilization of a virtual machine"
      ],
      correct: [0, 1, 2],
      explanation: "Summarization, code generation, and image generation are common generative AI scenarios. Measuring CPU utilization is monitoring, not generative AI.",
      tip: "Look for creation or transformation of content. Infrastructure metrics are distractors."
    },
    {
      id: "gai-q14", type: "single",
      question: "An enterprise wants access to GPT models through Azure with Azure identity, compliance, networking, and monitoring controls. Which service should it choose?",
      options: ["Azure OpenAI Service", "Azure App Service", "Azure Blob Storage", "Azure Virtual Desktop"],
      correct: [0],
      explanation: "Azure OpenAI Service provides access to OpenAI models as Azure resources with enterprise security, compliance, and operational controls.",
      tip: "GPT models plus Azure enterprise controls = Azure OpenAI Service."
    },
    {
      id: "gai-q15", type: "single",
      question: "Which statement best distinguishes Azure OpenAI Service from the public OpenAI consumer service?",
      options: [
        "Azure OpenAI is delivered as an Azure service with Azure enterprise controls",
        "Azure OpenAI can only generate images and cannot generate text",
        "Azure OpenAI is used only for virtual machine monitoring",
        "Azure OpenAI does not support embeddings"
      ],
      correct: [0],
      explanation: "Azure OpenAI provides OpenAI model capabilities through Azure, integrating with Azure security, compliance, identity, networking, and management features. It supports text, images, embeddings, and other capabilities depending on model availability.",
      tip: "The distinction is the Azure platform wrapper and enterprise controls, not a completely different AI concept."
    },
    {
      id: "gai-q16", type: "single",
      question: "A data scientist wants to interactively try a GPT model, adjust prompts, and test model settings before writing application code. Where should they start?",
      options: ["Azure AI Foundry playground", "Azure DNS", "Azure Firewall", "A storage lifecycle policy"],
      correct: [0],
      explanation: "The Azure AI Foundry playground is an interactive environment for experimenting with models, prompts, system messages, and parameters before building an app.",
      tip: "Experimenting with prompts in a portal experience = playground."
    },
    {
      id: "gai-q17", type: "single",
      question: "A team needs a platform to build, test, evaluate, and deploy a custom generative AI application. Which Azure service experience is the best match?",
      options: ["Azure AI Foundry", "Azure Key Vault only", "Azure Monitor only", "Azure Load Balancer"],
      correct: [0],
      explanation: "Azure AI Foundry is the end-to-end platform for building, testing, evaluating, deploying, and managing generative AI applications. Key Vault and Monitor may support an app but are not the generative AI app-building platform.",
      tip: "Build/test/evaluate/deploy generative AI app = Azure AI Foundry."
    },
    {
      id: "gai-q18", type: "multi",
      question: "Which model providers or families can be represented in the Azure AI Foundry model catalog? (Select all that apply.)",
      options: ["OpenAI", "Microsoft", "Meta Llama", "Mistral"],
      correct: [0, 1, 2, 3],
      explanation: "The model catalog includes foundation models from multiple providers and families, including OpenAI, Microsoft, Meta Llama, Mistral, Hugging Face, and others.",
      tip: "Model catalog = many foundation models, not only OpenAI models."
    },
    {
      id: "gai-q19", type: "single",
      question: "A solution architect is comparing GPT, Microsoft, Meta Llama, Mistral, and Hugging Face models to choose one for an app. Which Azure AI Foundry capability is being used?",
      options: ["Model catalog", "Content filter", "System message", "Tokenization"],
      correct: [0],
      explanation: "The model catalog is used to discover, compare, and select foundation models from multiple providers and model families.",
      tip: "Choosing among many foundation models = model catalog."
    },
    {
      id: "gai-q20", type: "single",
      question: "A company wants a repeatable workflow that connects prompts, retrieval, evaluation, and deployment steps for a generative AI app. Which Azure AI Foundry capability is most relevant?",
      options: ["Prompt flow", "DALL·E", "Network Watcher", "Object detection"],
      correct: [0],
      explanation: "Prompt flow helps create orchestrated, repeatable flows for prompt-based applications, including retrieval, evaluation, and deployment-related steps.",
      tip: "Workflow/orchestration/evaluation around prompts = prompt flow."
    },
    {
      id: "gai-q21", type: "single",
      question: "A chatbot must block prompts and responses in categories such as hate, sexual content, violence, and self-harm. What Azure OpenAI safety feature addresses this?",
      options: ["Content filters", "System message only", "Embeddings only", "Fine-tuning only"],
      correct: [0],
      explanation: "Content filters evaluate prompts and completions for harmful categories and can block or flag unsafe content. A system message can guide behavior but is not the primary category-blocking safety system.",
      tip: "Hate/sexual/violence/self-harm categories = content filters."
    },
    {
      id: "gai-q22", type: "multi",
      question: "Which actions help mitigate risks in a generative AI solution? (Select all that apply.)",
      options: [
        "Use content filters for harmful content categories",
        "Ground responses with trusted data through RAG",
        "Evaluate and monitor outputs after deployment",
        "Assume all generated answers are always factually correct"
      ],
      correct: [0, 1, 2],
      explanation: "Content filters, grounding/RAG, evaluation, and monitoring all help mitigate generative AI risks. Assuming generated answers are always correct ignores hallucination risk.",
      tip: "On responsible AI multi-select, eliminate any option that says to ignore, assume, remove oversight, or skip monitoring."
    },
    {
      id: "gai-q23", type: "single",
      question: "What is the correct Microsoft process order for managing potential harms in a generative AI solution?",
      options: [
        "Identify → Measure → Mitigate → Operate",
        "Operate → Mitigate → Measure → Identify",
        "Fine-tune → Tokenize → Deploy → Ignore",
        "Classify → Regress → Cluster → Detect"
      ],
      correct: [0],
      explanation: "The responsible AI process for generative AI harms is Identify potential harms, Measure their presence, Mitigate them, and Operate the solution responsibly.",
      tip: "The order is logical: identify first, operate last."
    },
    {
      id: "gai-q24", type: "single",
      question: "A team has many examples showing the exact style and structure they want the model to produce for a narrow task. The underlying facts do not change often. What may be appropriate?",
      options: ["Fine-tuning", "RAG for changing documents only", "DALL·E image generation", "A CPU autoscale rule"],
      correct: [0],
      explanation: "Fine-tuning can adapt a model to a specialized task, style, or response pattern using examples. RAG is typically preferred for grounding answers in changing external knowledge.",
      tip: "Behavior/style/task pattern from examples = fine-tuning. Fresh knowledge source = RAG."
    },
    {
      id: "gai-q25", type: "single",
      question: "A company wants an assistant embedded in employee workflows that helps draft documents, summarize meetings, and answer questions through natural language. What is the best general term?",
      options: ["Copilot", "Subnet", "Regression metric", "Blob container"],
      correct: [0],
      explanation: "A copilot is a generative AI application that assists users in a workflow through natural-language interaction, content generation, summarization, and task support.",
      tip: "Copilot family awareness is high level: copilots are generative AI apps, not a separate AI category."
    },
    {
      id: "gai-q26", type: "multi",
      question: "Which pairings are correct? (Select all that apply.)",
      options: [
        "DALL·E — image generation from text prompts",
        "Whisper — speech transcription or translation",
        "Embeddings — semantic similarity search",
        "Content filter — setting the assistant's friendly persona"
      ],
      correct: [0, 1, 2],
      explanation: "DALL·E generates images, Whisper handles speech-to-text scenarios, and embeddings support semantic similarity. A system message sets persona; a content filter blocks harmful categories.",
      tip: "Persona belongs to system message, not content filter."
    },
    {
      id: "gai-q27", type: "single",
      question: "Which option best distinguishes Azure AI Foundry from Azure OpenAI Service?",
      options: [
        "Azure AI Foundry is a broader platform for building and managing generative AI apps; Azure OpenAI provides access to OpenAI models on Azure",
        "Azure AI Foundry is only for storing files; Azure OpenAI is only for networking",
        "Azure AI Foundry can only use one model and has no playground",
        "Azure OpenAI is the model catalog for all providers"
      ],
      correct: [0],
      explanation: "Azure AI Foundry is the broader app-building and management platform with tools like playground, prompt flow, and model catalog. Azure OpenAI Service specifically provides OpenAI model capabilities as Azure resources.",
      tip: "Foundry = platform. Azure OpenAI = OpenAI models on Azure. Model catalog = model selection."
    },
    {
      id: "gai-q28", type: "multi",
      question: "Which statements correctly compare RAG and fine-tuning? (Select all that apply.)",
      options: [
        "RAG retrieves relevant data and adds it as context before generation",
        "RAG is useful when answers must reflect frequently changing company content",
        "Fine-tuning can adapt model behavior or style using examples",
        "Fine-tuning is always the simplest way to add daily policy updates to a model"
      ],
      correct: [0, 1, 2],
      explanation: "RAG retrieves and grounds responses in external content, which is useful for changing organizational data. Fine-tuning can adapt behavior or style from examples, but it is not usually the simplest approach for daily knowledge updates.",
      tip: "Changing facts → RAG. Behavior or style from training examples → fine-tuning."
    }
  ]
});
