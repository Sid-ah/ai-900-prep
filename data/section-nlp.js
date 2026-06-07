StudyHub.registerSection({
  id: "nlp",
  title: "Natural Language Processing",
  domain: "Natural Language Processing",
  weight: "15–20%",
  icon: "💬",
  order: 1,
  summary: "Natural language processing solutions use AI to understand, analyze, translate, and generate human language in text or speech. For AI-900, learn to choose between **Azure AI Language** for text understanding, **Azure AI Speech** for spoken audio, and **Azure AI Translator** for text translation.",

  notes: [
    {
      heading: "Core NLP workload scenarios",
      intro: "AI-900 questions usually describe a text or speech task and ask which feature solves it.",
      table: {
        headers: ["Workload", "What it does", "Scenario trigger words"],
        rows: [
          ["**Key phrase extraction**", "Finds the main topics in text", "important terms, topics, summarize themes"],
          ["**Entity recognition (NER)**", "Identifies named entities such as people, places, dates, organizations", "names, locations, dates, products"],
          ["**Sentiment analysis**", "Scores text as positive, negative, neutral, or mixed", "customer mood, satisfaction, review tone"],
          ["**Opinion mining**", "Finds opinions about specific aspects", "battery is great but screen is dim"],
          ["**Language detection**", "Detects the language used in text", "English, Spanish, unknown language"],
          ["**PII detection**", "Finds personal or sensitive information", "phone numbers, email addresses, national IDs"],
          ["**Summarization**", "Condenses long text into shorter output", "summary, main points, shorten article"],
          ["**Conversational language understanding**", "Predicts intents and extracts entities from user utterances", "book flight intent, city entity, chatbot commands" ]
        ]
      },
      tip: "Text meaning and extraction = Language. Spoken audio = Speech. Text translation between languages = Translator."
    },
    {
      heading: "Azure AI Language service",
      intro: "Azure AI Language is the main service for text analytics and language understanding.",
      table: {
        headers: ["Feature", "Use it for", "Typical output"],
        rows: [
          ["Sentiment analysis", "Understand whether text is positive, negative, neutral, or mixed", "Sentiment label and confidence scores"],
          ["Opinion mining", "Connect sentiment to aspects in text", "Aspect sentiment such as room positive, service negative"],
          ["Named entity recognition", "Extract people, organizations, locations, dates, quantities", "Entities, categories, confidence"],
          ["Key phrase extraction", "Identify important words and phrases", "A list of key phrases"],
          ["Language detection", "Detect the written language", "Language name and ISO code"],
          ["PII detection", "Detect and optionally redact personal information", "PII categories and redacted text"],
          ["Summarization", "Create concise summaries of documents or conversations", "Extractive or abstractive summary"],
          ["CLU and question answering", "Build language-aware apps and bots", "Intent, entities, or an answer from a knowledge base" ]
        ]
      },
      points: [
        "Use Language service for text input, even if the text originally came from speech-to-text.",
        "NER extracts entities; PII detection is a specialized entity task focused on sensitive personal data.",
        "CLU is for intent and entity recognition in conversational apps."
      ]
    },
    {
      heading: "Text analytics decision guide",
      table: {
        headers: ["Scenario", "Choose", "Why"],
        rows: [
          ["Find whether a product review is positive or negative", "Sentiment analysis", "It measures attitude or tone"],
          ["Find that a review says the battery is good but the screen is bad", "Opinion mining", "It links sentiment to aspects"],
          ["Extract Microsoft, London, and April 5 from text", "Named entity recognition", "It identifies entities and their categories"],
          ["Find the main topics in a support ticket", "Key phrase extraction", "It returns important terms"],
          ["Detect whether a message is written in French", "Language detection", "It identifies the language"],
          ["Remove emails and phone numbers before storage", "PII detection", "It detects and can redact personal data"],
          ["Create a short version of a long article", "Summarization", "It condenses content" ]
        ]
      },
      tip: "Sentiment says **how the writer feels**. Key phrases say **what the text is about**. NER says **which named things appear**."
    },
    {
      heading: "Language understanding, intents, and entities",
      intro: "Conversational language understanding is used when an app must interpret what the user wants to do.",
      table: {
        headers: ["Concept", "Meaning", "Example"],
        rows: [
          ["Utterance", "What the user says", "Book a flight to Paris tomorrow"],
          ["Intent", "The user's goal", "BookFlight"],
          ["Entity", "Important information needed to fulfill the intent", "Destination = Paris, Date = tomorrow"],
          ["Question answering", "Returns an answer from a knowledge base or documents", "What is the refund policy"],
          ["Language model", "Learns patterns in text to predict or understand language", "Map utterances to intents" ]
        ]
      },
      points: [
        "Use CLU when the app must route commands such as check balance, reset password, or book appointment.",
        "Use question answering when users ask natural-language questions and the answer should come from existing FAQ or documentation content."
      ],
      tip: "Command or goal = intent. Details that fill the command = entities."
    },
    {
      heading: "Azure AI Speech service",
      intro: "Azure AI Speech is for audio input or audio output.",
      table: {
        headers: ["Capability", "Use it for", "Typical output"],
        rows: [
          ["Speech-to-text", "Transcribe spoken audio", "Text transcript"],
          ["Text-to-speech", "Generate spoken audio from text", "Audio using a selected voice"],
          ["Speech translation", "Translate spoken audio into another language", "Translated text or speech"],
          ["Speaker recognition", "Recognize or verify a speaker from voice characteristics", "Speaker identity or verification result"],
          ["Custom speech", "Improve recognition for domain terms or accents", "Customized speech recognition model" ]
        ]
      },
      points: [
        "Use speech-to-text when the source is audio and the result should be a transcript.",
        "Use text-to-speech when the source is text and the result should be spoken audio.",
        "Use speech translation when spoken words must be translated, not just transcribed."
      ],
      tip: "If microphones, audio files, voices, or transcripts are mentioned, check whether the answer should be Speech before choosing Language."
    },
    {
      heading: "Translator vs Language vs Speech",
      intro: "The exam often tests service boundaries rather than deep implementation details.",
      table: {
        headers: ["Need", "Choose", "Boundary"],
        rows: [
          ["Translate written text from English to Japanese", "Azure AI Translator", "Text translation across languages"],
          ["Detect the language of a written review", "Azure AI Language", "Language detection, not translation"],
          ["Transcribe a call recording", "Azure AI Speech", "Audio to text"],
          ["Translate live spoken English into Spanish captions", "Azure AI Speech translation", "Spoken audio translation"],
          ["Analyze transcript sentiment after a call", "Azure AI Language", "Text analytics after transcription"],
          ["Read a response aloud to a user", "Azure AI Speech text-to-speech", "Text to audio" ]
        ]
      },
      callout: "A solution can combine services. For example, a call center might use Speech to transcribe audio, then Language to detect sentiment and key phrases."
    },
    {
      heading: "Common exam patterns",
      table: {
        headers: ["Question wording", "Best answer"],
        rows: [
          ["Find names, organizations, locations, and dates", "Named entity recognition"],
          ["Find and redact phone numbers and email addresses", "PII detection"],
          ["Understand a user's goal in a chatbot", "Conversational language understanding"],
          ["Answer questions from an FAQ", "Question answering"],
          ["Translate a website into many languages", "Azure AI Translator"],
          ["Create captions from a live meeting", "Speech-to-text"],
          ["Make an app speak responses aloud", "Text-to-speech"],
          ["Translate spoken audio during a meeting", "Speech translation" ]
        ]
      },
      tip: "Do not overthink AI-900: identify the input type, the desired output, and whether the task is analysis, translation, or speech conversion."
    },
    {
      heading: "Exam skills mapping",
      intro: "This section maps to the official **NLP workload scenarios** and **Azure tools/services** objectives:",
      points: [
        "Identify NLP workloads: key phrase extraction, entity recognition, sentiment analysis with opinion mining, language detection, language modeling and understanding, PII detection, and summarization.",
        "Identify speech workloads: speech recognition, speech synthesis, speech translation, and speaker recognition.",
        "Identify Azure AI Language capabilities: sentiment, NER, key phrases, language detection, CLU, question answering, PII, and summarization.",
        "Identify Azure AI Speech capabilities: speech-to-text, text-to-speech, speech translation, and speaker recognition.",
        "Identify Azure AI Translator for text translation across languages and distinguish it from Language and Speech services."
      ]
    }
  ],

  flashcards: [
    { front: "Azure AI Language vs Azure AI Speech vs Azure AI Translator", back: "Language = text understanding and analytics. Speech = audio in or audio out. Translator = text translation across languages." },
    { front: "Which feature finds the main topics in text?", back: "**Key phrase extraction** returns important terms and phrases from documents or messages." },
    { front: "Which feature identifies people, places, organizations, dates, and quantities?", back: "**Named entity recognition (NER)**." },
    { front: "Which feature detects whether a review is positive or negative?", back: "**Sentiment analysis**." },
    { front: "What is opinion mining?", back: "A sentiment feature that links opinions to specific aspects, such as battery positive but screen negative." },
    { front: "Which feature detects the written language of text?", back: "**Language detection** in Azure AI Language." },
    { front: "Which feature finds and redacts emails, phone numbers, and IDs?", back: "**PII detection** in Azure AI Language." },
    { front: "Which feature creates a short version of a long document?", back: "**Summarization**." },
    { front: "Intent vs entity in conversational language understanding", back: "Intent = the user's goal. Entity = details needed to fulfill that goal, such as city or date." },
    { front: "Which feature understands chatbot commands like reset my password?", back: "**Conversational language understanding (CLU)** predicts intents and extracts entities." },
    { front: "Which feature answers user questions from an FAQ or knowledge base?", back: "**Question answering** in Azure AI Language." },
    { front: "Which service converts spoken audio to text?", back: "**Azure AI Speech** speech-to-text." },
    { front: "Which service converts text to spoken audio?", back: "**Azure AI Speech** text-to-speech." },
    { front: "Which capability translates spoken audio into another language?", back: "**Speech translation** in Azure AI Speech." },
    { front: "Which service translates written text across languages?", back: "**Azure AI Translator**." },
    { front: "A call center wants transcripts and then sentiment. Which services might be combined?", back: "Use **Speech** for speech-to-text, then **Language** for sentiment analysis on the transcript." },
    { front: "NER vs PII detection", back: "NER extracts general entities. PII detection focuses on personal or sensitive data and can support redaction." },
    { front: "Key phrases vs summarization", back: "Key phrases return important terms. Summarization produces a shorter version of the content." },
    { front: "Language detection vs Translator", back: "Language detection identifies the language. Translator converts text from one language to another." },
    { front: "Speech-to-text vs text-to-speech", back: "Speech-to-text transcribes audio into words. Text-to-speech speaks written words aloud." },
    { front: "Which feature recognizes or verifies a person from their voice?", back: "**Speaker recognition** in Azure AI Speech." },
    { front: "What input type should make you consider Azure AI Speech first?", back: "Audio input or audio output: microphones, call recordings, spoken responses, voice, or captions from speech." }
  ],

  questions: [
    {
      id: "nlp-q1", type: "single",
      question: "A company wants to find the main topics mentioned in thousands of support tickets. Which Azure AI Language feature should it use?",
      options: ["Key phrase extraction", "Speech-to-text", "Text-to-speech", "Face detection"],
      correct: [0],
      explanation: "Key phrase extraction identifies important terms and topics in text, which is exactly what is needed for support ticket theme analysis.",
      tip: "Main topics or important terms in text = key phrase extraction."
    },
    {
      id: "nlp-q2", type: "single",
      question: "An app must identify names of people, organizations, locations, and dates in news articles. Which feature fits?",
      options: ["Sentiment analysis", "Named entity recognition", "Language detection", "Text-to-speech"],
      correct: [1],
      explanation: "Named entity recognition identifies and categorizes entities such as people, organizations, locations, dates, and quantities in text.",
      tip: "Named things in text = NER."
    },
    {
      id: "nlp-q3", type: "single",
      question: "A retailer wants to score customer reviews as positive, negative, neutral, or mixed. Which feature should it choose?",
      options: ["Language detection", "Sentiment analysis", "Key phrase extraction", "Speaker recognition"],
      correct: [1],
      explanation: "Sentiment analysis evaluates the tone of text and returns sentiment labels and confidence scores. It is the standard feature for positive or negative review analysis.",
      tip: "Positive, negative, neutral, or mixed = sentiment analysis."
    },
    {
      id: "nlp-q4", type: "single",
      question: "A hotel review says the room was clean but the front desk service was slow. The business wants sentiment for each aspect. Which feature helps?",
      options: ["Opinion mining", "Language detection", "Speech translation", "Question answering"],
      correct: [0],
      explanation: "Opinion mining identifies opinions about specific aspects or targets in text, such as room positive and service negative. Basic sentiment analysis may only score the overall review.",
      tip: "Sentiment tied to specific aspects = opinion mining."
    },
    {
      id: "nlp-q5", type: "single",
      question: "A website receives customer messages and must detect which language each message is written in before routing it. Which feature should be used?",
      options: ["Azure AI Translator", "Language detection", "Text-to-speech", "PII detection"],
      correct: [1],
      explanation: "Language detection identifies the language of written text. Translator would be used if the site needed to convert the message into another language.",
      tip: "Identify the language = Language detection. Convert languages = Translator."
    },
    {
      id: "nlp-q6", type: "single",
      question: "A company must detect and redact email addresses, phone numbers, and government ID numbers from chat logs. Which feature fits best?",
      options: ["PII detection", "Key phrase extraction", "Speech synthesis", "Question answering"],
      correct: [0],
      explanation: "PII detection identifies personal or sensitive information such as emails, phone numbers, and ID numbers and can support redaction.",
      tip: "Personal data and redaction = PII detection."
    },
    {
      id: "nlp-q7", type: "multi",
      question: "Which are Azure AI Language text analytics capabilities? (Select all that apply.)",
      options: ["Sentiment analysis", "Named entity recognition", "Text-to-speech", "Key phrase extraction"],
      correct: [0, 1, 3],
      explanation: "Sentiment analysis, named entity recognition, and key phrase extraction are Azure AI Language capabilities. Text-to-speech belongs to Azure AI Speech.",
      tip: "If the output is audio, it belongs to Speech, not Language text analytics."
    },
    {
      id: "nlp-q8", type: "single",
      question: "A bot must understand that book a flight to Paris tomorrow has the goal BookFlight and entities destination Paris and date tomorrow. Which feature is being used?",
      options: ["Conversational language understanding", "Key phrase extraction", "Azure AI Translator", "Speech synthesis"],
      correct: [0],
      explanation: "Conversational language understanding predicts the user's intent and extracts entities from utterances, which allows a bot to act on commands.",
      tip: "Intent plus entities in a user command = CLU."
    },
    {
      id: "nlp-q9", type: "single",
      question: "A support bot should answer natural-language questions using the company's existing FAQ page. Which Azure AI Language capability fits?",
      options: ["Question answering", "Speaker recognition", "Object detection", "Speech translation"],
      correct: [0],
      explanation: "Question answering returns answers from a knowledge base, FAQ, or document content. It is designed for natural-language FAQ-style scenarios.",
      tip: "FAQ or knowledge base answers = question answering."
    },
    {
      id: "nlp-q10", type: "single",
      question: "A meeting app must convert live spoken audio into captions. Which service and capability should be used?",
      options: ["Azure AI Speech speech-to-text", "Azure AI Language key phrase extraction", "Azure AI Translator text translation", "Azure AI Vision OCR"],
      correct: [0],
      explanation: "Speech-to-text in Azure AI Speech converts spoken audio into text, which can be displayed as captions. Language features analyze existing text but do not transcribe audio.",
      tip: "Audio to text = speech-to-text."
    },
    {
      id: "nlp-q11", type: "single",
      question: "An accessibility feature must read article text aloud to users. Which capability is required?",
      options: ["Text-to-speech", "Speech-to-text", "Language detection", "NER"],
      correct: [0],
      explanation: "Text-to-speech converts written text into spoken audio. Speech-to-text does the opposite by transcribing audio into text.",
      tip: "Text in, voice out = text-to-speech."
    },
    {
      id: "nlp-q12", type: "single",
      question: "A live conference app must translate a presenter's spoken English into Spanish captions. Which capability should it use?",
      options: ["Speech translation", "Text-to-speech only", "Language detection only", "Key phrase extraction"],
      correct: [0],
      explanation: "Speech translation handles spoken audio and translates it into another language, often as translated text or speech. Text-only Translator would require text input first.",
      tip: "Spoken audio plus translation = Speech translation."
    },
    {
      id: "nlp-q13", type: "single",
      question: "A documentation site must translate written pages from English into French, German, and Japanese. Which Azure service should it use?",
      options: ["Azure AI Translator", "Azure AI Speech", "Azure AI Face", "Azure AI Vision"],
      correct: [0],
      explanation: "Azure AI Translator provides text translation across languages. Speech is for audio, while Vision and Face are for image scenarios.",
      tip: "Written text across languages = Translator."
    },
    {
      id: "nlp-q14", type: "multi",
      question: "Which scenarios should use Azure AI Speech? (Select all that apply.)",
      options: ["Transcribe a call recording", "Generate spoken audio from a text response", "Translate live spoken audio", "Extract key phrases from a written article"],
      correct: [0, 1, 2],
      explanation: "Transcription, text-to-speech, and speech translation are Speech service capabilities. Extracting key phrases from written text is an Azure AI Language feature.",
      tip: "Audio in or audio out = Speech. Text analytics = Language."
    },
    {
      id: "nlp-q15", type: "single",
      question: "A call center wants to analyze customer mood from call recordings. What is the most complete service flow?",
      options: ["Use Speech to transcribe audio, then Language sentiment analysis on the transcript", "Use Translator only", "Use Vision OCR, then Face identification", "Use Speech text-to-speech only"],
      correct: [0],
      explanation: "The source is audio, so Speech transcribes it to text. Sentiment analysis in Language can then evaluate the transcript. Many real solutions combine services this way.",
      tip: "When the desired analysis is text-based but the source is audio, transcribe first, then analyze."
    },
    {
      id: "nlp-q16", type: "single",
      question: "A security app must verify a person based on their voice characteristics. Which Speech capability is relevant?",
      options: ["Speaker recognition", "Key phrase extraction", "OCR", "Question answering"],
      correct: [0],
      explanation: "Speaker recognition can recognize or verify a speaker using voice characteristics. The other options do not identify speakers from audio.",
      tip: "Voice identity or speaker verification = speaker recognition."
    },
    {
      id: "nlp-q17", type: "single",
      question: "A legal team wants a short summary of a long contract to review the main points quickly. Which feature should it use?",
      options: ["Summarization", "Language detection", "Text-to-speech", "Object detection"],
      correct: [0],
      explanation: "Summarization condenses long text into a shorter version while preserving key information. Language detection would only identify the language.",
      tip: "Shorter version of long text = summarization."
    },
    {
      id: "nlp-q18", type: "multi",
      question: "Which statements correctly distinguish NLP features? (Select all that apply.)",
      options: ["Sentiment analysis detects attitude or tone", "NER identifies named things such as people and places", "Language detection translates text into another language", "PII detection can find personal data such as phone numbers"],
      correct: [0, 1, 3],
      explanation: "Sentiment detects tone, NER identifies named entities, and PII detection finds personal data. Language detection identifies the language; it does not translate the text.",
      tip: "Detection identifies what is there. Translation changes text into another language."
    },
    {
      id: "nlp-q19", type: "single",
      question: "A company wants to know which products are mentioned most often in customer comments, without judging whether the comments are positive or negative. Which feature should it use?",
      options: ["Key phrase extraction", "Sentiment analysis", "Text-to-speech", "Speech translation"],
      correct: [0],
      explanation: "Key phrase extraction returns important terms and topics, such as product names or recurring issues. Sentiment analysis is about attitude, not topic frequency.",
      tip: "What topics are mentioned = key phrases. How people feel = sentiment."
    },
    {
      id: "nlp-q20", type: "single",
      question: "An app must detect that the text contains a date, a currency amount, and a location. Which feature is the best fit?",
      options: ["Named entity recognition", "Text-to-speech", "Speech translation", "Opinion mining"],
      correct: [0],
      explanation: "Named entity recognition can identify entities such as dates, currency amounts, and locations. Opinion mining finds sentiment about aspects.",
      tip: "Dates, quantities, money, locations, people, and organizations are common NER clues."
    },
    {
      id: "nlp-q21", type: "multi",
      question: "Which tasks are best handled by Azure AI Translator? (Select all that apply.)",
      options: ["Translate a written product description from English to Italian", "Translate website text into multiple languages", "Detect and redact phone numbers", "Translate typed chat messages between users"],
      correct: [0, 1, 3],
      explanation: "Azure AI Translator handles written text translation across languages, including product descriptions, websites, and typed chat messages. Detecting and redacting phone numbers is PII detection in Azure AI Language.",
      tip: "Translator changes written text from one language to another; it does not redact sensitive data."
    },
    {
      id: "nlp-q22", type: "single",
      question: "A chatbot hears a spoken request from a user, converts it to text, then determines the user's intent. Which services are involved?",
      options: ["Speech for transcription, then Language for CLU", "Translator only", "Vision for OCR, then Face", "Language detection only"],
      correct: [0],
      explanation: "The spoken request first requires Speech speech-to-text. After transcription, Azure AI Language conversational language understanding can determine the user's intent and entities.",
      tip: "For spoken chatbot commands, use Speech first and Language CLU second."
    }
  ]
});
