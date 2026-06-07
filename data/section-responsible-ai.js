StudyHub.registerSection({
  id: "responsible-ai",
  title: "Responsible AI",
  domain: "AI Workloads & Responsible AI",
  weight: "15–20%",
  icon: "⚖️",
  order: 2,
  summary: "Microsoft defines **six responsible AI principles**: Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, and Accountability. AI-900 tests whether you can **match a described situation to the right principle** — so learn the one-line trigger for each.",

  notes: [
    {
      heading: "The Six Responsible AI Principles",
      intro: "Memorize the trigger phrase for each principle — most exam questions describe a scenario and ask which principle applies.",
      table: {
        headers: ["Principle", "Core idea", "Scenario trigger words"],
        rows: [
          ["**Fairness**", "Treat all groups equally; avoid bias", "bias, discrimination, gender/ethnicity, equal treatment, loan/hiring approval"],
          ["**Reliability & Safety**", "Perform consistently and safely, even in unexpected conditions", "rigorous testing, safe failure, autonomous vehicle, harm if it malfunctions"],
          ["**Privacy & Security**", "Protect personal data and keep the system secure", "consent, personal/sensitive data, data protection, encryption, anonymization"],
          ["**Inclusiveness**", "Empower everyone, including people with disabilities", "accessibility, disabilities, all abilities, diverse users, captions/voice"],
          ["**Transparency**", "Make the system understandable; explain how it works and its limits", "explainable, understand the decision, how the model works, disclose limitations"],
          ["**Accountability**", "People (and governance) are responsible for AI outcomes", "governance, who is responsible, oversight, compliance, organizational principles"]
        ]
      },
      tip: "Two are easily confused: **Transparency** = *understanding* how/why it decided; **Accountability** = *people/governance* being answerable for it. If the scenario is about explaining a decision, pick Transparency; if it's about who is responsible or a governance framework, pick Accountability."
    },
    {
      heading: "Fairness",
      points: [
        "AI systems should treat everyone fairly and avoid affecting similarly situated groups of people in different ways.",
        "Example: a loan-approval or recruitment model must not be biased by gender, ethnicity, or age.",
        "Mitigations: evaluate models for bias across groups; tools like **Fairlearn** help assess and improve fairness."
      ]
    },
    {
      heading: "Reliability & Safety",
      points: [
        "AI must operate reliably, safely, and consistently — under normal conditions and unexpected ones.",
        "Requires rigorous **testing**, monitoring, and the ability to fail safely. Critical for autonomous vehicles, medical, and industrial systems.",
        "Example trigger: 'the system must respond safely if it encounters a situation it was not trained for.'"
      ]
    },
    {
      heading: "Privacy & Security",
      points: [
        "Protect personal and sensitive data; obtain consent; secure the system against threats.",
        "Techniques: data anonymization, encryption, access control, and respecting data-handling regulations.",
        "Example trigger: 'customer data must be kept confidential and used only with consent.'"
      ]
    },
    {
      heading: "Inclusiveness",
      points: [
        "AI should empower and engage **everyone**, including the 1B+ people with disabilities.",
        "Example: providing **captions** for the hearing impaired, **voice control** and screen-reader support, or designing for diverse languages and cultures.",
        "Trigger words: accessibility, disabilities, 'all abilities', inclusive design."
      ]
    },
    {
      heading: "Transparency",
      points: [
        "Users should understand how an AI system works, what it can and can't do, and why it made a decision.",
        "Includes disclosing limitations, intended use, and the data the model relies on (**interpretability/explainability**).",
        "Trigger words: explainable, understandable, 'know why', disclose how it works."
      ]
    },
    {
      heading: "Accountability",
      points: [
        "**People** design, build, and operate AI and remain accountable for how it works and its impact.",
        "Organizations should put **governance and organizational principles** in place to meet ethical and legal standards.",
        "Trigger words: governance, oversight, responsibility, compliance framework."
      ]
    },
    {
      heading: "Responsible AI for Generative AI",
      points: [
        "Generative models can produce **harmful, biased, inaccurate (hallucinated), or copyrighted** content — extra safeguards are needed.",
        "Azure provides **content filters** (hate, sexual, violence, self-harm), **system messages/metaprompts** to constrain behavior, and **red-teaming** to test for harms.",
        "The mitigation process: **Identify** potential harms → **Measure** their presence in outputs → **Mitigate** (model, safety system, metaprompt, UX) → **Operate** responsibly with monitoring."
      ],
      tip: "If a generative-AI question mentions blocking offensive output, the answer is usually a **content filter / safety system**; if it mentions guiding the model's behavior or persona, the answer is the **system message (metaprompt)**."
    },
    {
      heading: "Exam skills mapping",
      intro: "This section maps to the official objective **Identify guiding principles for responsible AI**:",
      points: [
        "Fairness · Reliability & safety · Privacy & security · Inclusiveness · Transparency · Accountability",
        "Plus: responsible AI considerations specific to **generative AI** workloads."
      ]
    }
  ],

  flashcards: [
    { front: "Name the six Microsoft Responsible AI principles.", back: "**Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, Accountability.**" },
    { front: "A loan model must not discriminate by gender or ethnicity. Which principle?", back: "**Fairness** — treat all groups equitably and avoid bias." },
    { front: "An autonomous system must be rigorously tested and fail safely. Which principle?", back: "**Reliability & Safety** — perform consistently and safely, including in unexpected conditions." },
    { front: "Customer data must be kept confidential and used only with consent. Which principle?", back: "**Privacy & Security** — protect personal data and secure the system." },
    { front: "An app adds captions and voice control for users with disabilities. Which principle?", back: "**Inclusiveness** — empower everyone, including people of all abilities." },
    { front: "Users must understand how the model reached a decision and its limits. Which principle?", back: "**Transparency** — make the system interpretable and disclose its capabilities/limitations." },
    { front: "An organization sets up governance to be answerable for AI outcomes. Which principle?", back: "**Accountability** — people and governance structures are responsible for the AI." },
    { front: "How do you tell Transparency from Accountability?", back: "Transparency = *understanding* how/why the system works. Accountability = *who is responsible* / governance and oversight." },
    { front: "Which tool helps assess and mitigate model bias?", back: "**Fairlearn** — supports the **Fairness** principle." },
    { front: "What risks are specific to generative AI that need extra safeguards?", back: "Harmful/offensive content, bias, **hallucinations** (inaccurate output), and reproducing copyrighted material." },
    { front: "What blocks hate/sexual/violent/self-harm content in Azure OpenAI?", back: "**Content filters** (the safety system) — part of responsible generative AI." },
    { front: "What is a system message / metaprompt used for?", back: "To guide the model's behavior, persona, and constraints (e.g. 'only answer about company products')." },
    { front: "Name the 4 stages of mitigating harms in a generative AI solution.", back: "**Identify → Measure → Mitigate → Operate** potential harms." },
    { front: "Providing screen-reader support and multiple languages reflects which principle?", back: "**Inclusiveness.**" },
    { front: "Disclosing that an AI system has limitations and may be wrong reflects which principle?", back: "**Transparency.**" },
    { front: "A medical diagnosis AI undergoes extensive validation before release. Which principle?", back: "**Reliability & Safety.**" },
    { front: "Encrypting data and anonymizing records supports which principle?", back: "**Privacy & Security.**" },
    { front: "Having a human ultimately responsible for an AI decision reflects which principle?", back: "**Accountability.**" }
  ],

  questions: [
    {
      id: "rai-q1", type: "single",
      question: "A bank's loan-approval model is found to approve applicants of one ethnicity more often than equally qualified applicants of another. Which responsible AI principle is most directly violated?",
      options: ["Fairness", "Transparency", "Reliability & Safety", "Accountability"],
      correct: [0],
      explanation: "Treating similarly qualified groups differently is a bias problem, which the Fairness principle addresses — AI should treat all people equitably. Transparency is about explainability, not bias outcomes.",
      tip: "Trigger words 'bias', 'discrimination', or different treatment of demographic groups → Fairness, almost every time."
    },
    {
      id: "rai-q2", type: "single",
      question: "A self-driving vehicle system is extensively tested to ensure it behaves safely even in road conditions it wasn't explicitly trained for. Which principle does this reflect?",
      options: ["Inclusiveness", "Reliability & Safety", "Privacy & Security", "Fairness"],
      correct: [1],
      explanation: "Performing consistently and safely — including under unexpected conditions — and undergoing rigorous testing is the Reliability & Safety principle.",
      tip: "'Rigorous testing', 'fail safely', physical harm if it malfunctions → Reliability & Safety."
    },
    {
      id: "rai-q3", type: "single",
      question: "An AI application encrypts user data, requires consent before processing, and anonymizes records. Which principle is being applied?",
      options: ["Transparency", "Accountability", "Privacy & Security", "Inclusiveness"],
      correct: [2],
      explanation: "Protecting personal/sensitive data through consent, encryption, and anonymization is the Privacy & Security principle.",
      tip: "Anything about consent, personal data protection, encryption, or confidentiality → Privacy & Security."
    },
    {
      id: "rai-q4", type: "single",
      question: "A video-conferencing AI automatically generates live captions and supports voice commands so people with hearing or mobility impairments can participate. Which principle?",
      options: ["Inclusiveness", "Fairness", "Reliability & Safety", "Transparency"],
      correct: [0],
      explanation: "Designing the solution so people of all abilities — including those with disabilities — can use it is the Inclusiveness principle.",
      tip: "Accessibility, disabilities, captions, 'all abilities' → Inclusiveness. Don't confuse with Fairness (which is about unbiased outcomes across groups)."
    },
    {
      id: "rai-q5", type: "single",
      question: "Regulators require that a credit-scoring AI be able to explain to applicants why they were declined, and disclose the model's limitations. Which principle?",
      options: ["Accountability", "Transparency", "Privacy & Security", "Reliability & Safety"],
      correct: [1],
      explanation: "Making the system understandable — explaining decisions and disclosing capabilities and limitations — is the Transparency principle.",
      tip: "'Explain the decision', 'understand how it works', 'disclose limitations' → Transparency."
    },
    {
      id: "rai-q6", type: "single",
      question: "A company establishes an internal review board and governance framework so that named individuals are responsible for the behavior and compliance of its AI systems. Which principle?",
      options: ["Transparency", "Fairness", "Accountability", "Inclusiveness"],
      correct: [2],
      explanation: "Putting governance and human responsibility in place for AI outcomes and compliance is the Accountability principle. People remain answerable for how AI works.",
      tip: "'Governance', 'oversight', 'who is responsible', 'compliance framework' → Accountability."
    },
    {
      id: "rai-q7", type: "single",
      question: "Which pair of principles is most often confused, and what distinguishes them?",
      options: [
        "Fairness vs Inclusiveness — both are about data protection",
        "Transparency vs Accountability — understanding the system vs being responsible for it",
        "Privacy vs Reliability — both are about testing",
        "Inclusiveness vs Accountability — both are about bias"
      ],
      correct: [1],
      explanation: "Transparency is about users understanding how/why the system works; Accountability is about people and governance being responsible for its outcomes. They are the most commonly confused pair on AI-900.",
      tip: "Make a mental rule: 'explain/understand' = Transparency; 'responsible/govern' = Accountability."
    },
    {
      id: "rai-q8", type: "single",
      question: "A generative AI chatbot occasionally produces confident but factually incorrect answers. What is this phenomenon called, and which responsible AI concern does it raise?",
      options: [
        "Overfitting — Fairness",
        "Hallucination — Reliability & Safety / accuracy",
        "Clustering — Inclusiveness",
        "Regression — Transparency"
      ],
      correct: [1],
      explanation: "Generative models can 'hallucinate' — produce plausible but false output. This is a reliability/accuracy concern that responsible generative AI must measure and mitigate (and disclose to users via transparency).",
      tip: "'Confident but wrong' generative output = hallucination. It's a known generative-AI risk requiring grounding, mitigation, and user disclosure."
    },
    {
      id: "rai-q9", type: "single",
      question: "In Azure OpenAI, what mechanism automatically blocks output categorized as hate, sexual, violence, or self-harm?",
      options: ["A system message", "Content filters (the safety system)", "Fairlearn", "A confusion matrix"],
      correct: [1],
      explanation: "Azure OpenAI content filters scan prompts and completions across harm categories (hate, sexual, violence, self-harm) and block flagged content. System messages guide behavior but don't classify/block harm categories automatically.",
      tip: "Blocking offensive categories → content filter. Shaping the model's persona/rules → system message (metaprompt)."
    },
    {
      id: "rai-q10", type: "single",
      question: "You want a generative model to stay on-topic (only answer questions about your company's products) and adopt a polite tone. What should you configure?",
      options: ["A content filter", "The system message (metaprompt)", "A clustering model", "Azure Key Vault"],
      correct: [1],
      explanation: "The system message (metaprompt) sets the assistant's role, scope, and tone — e.g., 'You only answer questions about Contoso products and respond politely.' Content filters block harmful categories but don't define scope/persona.",
      tip: "Behavior/scope/persona = system message. Harm blocking = content filter. Keep these two distinct."
    },
    {
      id: "rai-q11", type: "single",
      question: "What is the correct order of the four-stage process for managing harms in a generative AI solution?",
      options: [
        "Measure → Identify → Operate → Mitigate",
        "Identify → Measure → Mitigate → Operate",
        "Mitigate → Operate → Identify → Measure",
        "Identify → Mitigate → Measure → Operate"
      ],
      correct: [1],
      explanation: "Microsoft's guidance is Identify potential harms → Measure their presence in outputs → Mitigate at multiple layers → Operate the solution responsibly with monitoring.",
      tip: "Remember the logical flow: you can't measure what you haven't identified, can't mitigate what you haven't measured, and operate last."
    },
    {
      id: "rai-q12", type: "single",
      question: "A hiring tool is designed and tested to ensure it does not favor or penalize candidates based on age or gender. Which Microsoft tool specifically helps assess this concern?",
      options: ["Fairlearn", "Azure Monitor", "Power BI", "Azure Bastion"],
      correct: [0],
      explanation: "Fairlearn is an open-source toolkit that helps assess and mitigate unfairness/bias in models, directly supporting the Fairness principle.",
      tip: "Associate Fairlearn ↔ Fairness. The other options are unrelated to bias assessment."
    },
    {
      id: "rai-q13", type: "multi",
      question: "Which of the following are official Microsoft Responsible AI principles? (Select all that apply.)",
      options: ["Fairness", "Profitability", "Inclusiveness", "Accountability", "Scalability"],
      correct: [0, 2, 3],
      explanation: "Fairness, Inclusiveness, and Accountability are three of the six principles. Profitability and Scalability are not responsible AI principles.",
      tip: "The six are Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, Accountability. Anything business/architecture-flavored (profit, scale, cost) is a distractor."
    },
    {
      id: "rai-q14", type: "multi",
      question: "Which actions help build responsible GENERATIVE AI solutions? (Select all that apply.)",
      options: [
        "Apply content filters to block harmful categories",
        "Use a system message to constrain the model's scope and tone",
        "Disclose to users that responses are AI-generated and may be inaccurate",
        "Remove all human oversight to speed up responses"
      ],
      correct: [0, 1, 2],
      explanation: "Content filters, metaprompts/system messages, and transparent disclosure all support responsible generative AI. Removing human oversight contradicts the Accountability principle.",
      tip: "Any option that removes oversight, ignores harm, or hides AI involvement violates a principle — eliminate it immediately on multi-select."
    },
    {
      id: "rai-q15", type: "multi",
      question: "Which scenarios map to the Inclusiveness principle? (Select all that apply.)",
      options: [
        "Adding alt-text and screen-reader support to an AI app",
        "Generating real-time captions for deaf and hard-of-hearing users",
        "Encrypting data at rest",
        "Supporting multiple languages and dialects for diverse users"
      ],
      correct: [0, 1, 3],
      explanation: "Accessibility features (alt-text, screen readers, captions) and supporting diverse languages all reflect Inclusiveness. Encrypting data at rest is Privacy & Security.",
      tip: "Inclusiveness = empowering all users (especially disabilities/diversity). If the action is about protecting data, it's Privacy & Security instead."
    },
    {
      id: "rai-q16", type: "single",
      question: "An AI medical-imaging tool documents exactly what conditions it can and cannot detect, so clinicians know its limits. Which principle does this support?",
      options: ["Transparency", "Fairness", "Privacy & Security", "Inclusiveness"],
      correct: [0],
      explanation: "Disclosing capabilities and limitations so users understand and appropriately trust the system is Transparency.",
      tip: "'Documents/discloses its limitations' is a Transparency hallmark."
    },
    {
      id: "rai-q17", type: "single",
      question: "Which statement best describes the Accountability principle?",
      options: [
        "AI must be accessible to people with disabilities",
        "People and organizations are responsible for how their AI systems operate and must govern them",
        "AI must keep personal data confidential",
        "AI must explain its decisions to users"
      ],
      correct: [1],
      explanation: "Accountability means humans remain responsible for AI behavior and impact, supported by governance and organizational standards.",
      tip: "Match definitions carefully: accessibility=Inclusiveness, confidentiality=Privacy, explainability=Transparency, responsibility/governance=Accountability."
    },
    {
      id: "rai-q18", type: "single",
      question: "A company wants to red-team its generative AI app before launch — deliberately probing it to elicit harmful outputs. This is part of which responsible AI activity?",
      options: [
        "Identifying and measuring potential harms",
        "Improving model accuracy with regression",
        "Clustering customer segments",
        "Reducing latency"
      ],
      correct: [0],
      explanation: "Red-teaming deliberately tests the system to surface potential harms so they can be measured and mitigated — part of the Identify/Measure stages of responsible generative AI.",
      tip: "Red-teaming = proactively finding harms. It belongs to the Identify→Measure phases, not to model performance tuning."
    },
    {
      id: "rai-q19", type: "single",
      question: "Which principle is concerned with an AI system continuing to work correctly when it receives unusual or unexpected input?",
      options: ["Reliability & Safety", "Transparency", "Inclusiveness", "Accountability"],
      correct: [0],
      explanation: "Consistent, safe operation under both normal and unexpected conditions is Reliability & Safety.",
      tip: "'Unexpected conditions', 'consistent operation', 'safe behavior' → Reliability & Safety."
    },
    {
      id: "rai-q20", type: "single",
      question: "A photo-sharing app uses AI that performs worse at recognizing faces with darker skin tones. Which principle should the team prioritize to fix this?",
      options: ["Fairness", "Privacy & Security", "Transparency", "Accountability"],
      correct: [0],
      explanation: "Unequal performance across demographic groups is a bias issue addressed by the Fairness principle — the model should perform equitably for all users.",
      tip: "Different accuracy/quality across demographic groups = Fairness problem. Pair this mentally with bias-assessment tools like Fairlearn."
    }
  ]
});
