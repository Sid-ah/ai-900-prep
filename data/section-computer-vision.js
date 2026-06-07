StudyHub.registerSection({
  id: "computer-vision",
  title: "Computer Vision",
  domain: "Computer Vision",
  weight: "15–20%",
  icon: "👁️",
  order: 1,
  summary: "Computer vision solutions use AI to interpret images and video. For AI-900, focus on matching the scenario to the workload: **image classification** labels the whole image, **object detection** finds items with bounding boxes, **OCR** reads text, and **face detection/analysis** locates faces and analyzes allowed attributes.",

  notes: [
    {
      heading: "Core computer vision workloads",
      intro: "Most exam questions describe an image scenario and ask which capability or Azure service fits it.",
      table: {
        headers: ["Workload", "What it returns", "Scenario trigger words"],
        rows: [
          ["**Image classification**", "A label for the whole image", "classify photo, product category, damaged vs undamaged"],
          ["**Object detection**", "Labels plus bounding boxes and locations", "count objects, locate items, where is the helmet"],
          ["**OCR**", "Printed or handwritten text from an image or PDF", "read receipt text, extract license plate, digitize notes"],
          ["**Face detection and analysis**", "Face locations and supported attributes", "find faces, verify same person, identify known person"],
          ["**Spatial analysis**", "People presence and movement in physical spaces", "occupancy, line crossing, distance between people"],
          ["**Document understanding**", "Fields, tables, key-value pairs, layout", "invoice total, form fields, receipt merchant" ]
        ]
      },
      tip: "The fastest distinction: classification says **what the image is**; object detection says **what and where**; OCR says **what text**; Face says **who/which face** or face location."
    },
    {
      heading: "Azure AI Vision service",
      intro: "Azure AI Vision is the general-purpose service for analyzing images and reading text.",
      table: {
        headers: ["Capability", "Use it for", "Typical output"],
        rows: [
          ["Image analysis", "Generate tags, captions, dense captions, categories, object/person detection", "Labels, captions, confidence scores, bounding boxes"],
          ["OCR / Read", "Read printed and handwritten text from images and documents", "Lines, words, coordinates, confidence"],
          ["Object detection", "Detect common objects in an image", "Object label plus bounding box"],
          ["Spatial analysis", "Analyze video from physical spaces for people movement and occupancy", "Events such as person count or line crossing"],
          ["Image moderation support", "Find visual content signals used by safety workflows", "Tags or categories that can inform review" ]
        ]
      },
      points: [
        "Use Azure AI Vision when the model can use Microsoft's built-in image understanding without custom training.",
        "Use the **Read API** or OCR capability when the requirement is raw text extraction rather than form field understanding.",
        "Image analysis can produce human-readable captions such as a dog running in a park, not just tags."
      ]
    },
    {
      heading: "Classification vs object detection",
      intro: "These two are the most common computer vision distractors on AI-900.",
      table: {
        headers: ["Question clue", "Choose", "Why"],
        rows: [
          ["Determine whether a photo shows a cat or dog", "Image classification", "One label describes the whole image"],
          ["Find every car in a traffic image", "Object detection", "Each car needs a location"],
          ["Count products on a shelf", "Object detection", "Counting requires detecting each instance"],
          ["Route support tickets based on an uploaded product photo", "Image classification", "The image is assigned to one category"],
          ["Draw a box around each hard hat", "Object detection", "Bounding boxes are required" ]
        ]
      },
      tip: "If the answer must include **coordinates**, **location**, **count**, or **bounding box**, choose object detection, not classification."
    },
    {
      heading: "OCR vs Document Intelligence",
      intro: "Both can read text, but they solve different exam scenarios.",
      table: {
        headers: ["Need", "Best service", "Reason"],
        rows: [
          ["Read raw text from a street sign or handwritten note", "Azure AI Vision OCR / Read", "The task is text extraction from an image"],
          ["Extract invoice number, due date, total, and line items", "Azure AI Document Intelligence", "The task is structured form and field extraction"],
          ["Extract key-value pairs from tax forms", "Azure AI Document Intelligence", "Forms require layout, fields, and tables"],
          ["Read printed text embedded in a photo", "Azure AI Vision OCR / Read", "No form schema or field meaning is required"],
          ["Train a custom model for company-specific forms", "Azure AI Document Intelligence", "Custom document models understand recurring document structure" ]
        ]
      },
      points: [
        "OCR returns text and coordinates; it does not inherently know that a number is an invoice total.",
        "Document Intelligence builds on OCR plus document layout understanding to return structured fields, tables, and key-value pairs."
      ],
      tip: "Raw text = Vision OCR. Business form fields = Document Intelligence."
    },
    {
      heading: "Azure AI Face service",
      intro: "Face is a specialized service for face-related scenarios, separate from general image analysis.",
      table: {
        headers: ["Capability", "Meaning", "Exam scenario"],
        rows: [
          ["Face detection", "Locate faces in an image", "Blur faces in uploaded photos"],
          ["Face verification", "Compare two faces and decide whether they are the same person", "Employee badge photo matches selfie"],
          ["Face identification", "Find which known person in a group matches a detected face", "Identify registered members in a secure app"],
          ["Face attributes", "Return supported observable attributes", "Detect whether a face has glasses or head pose"],
          ["Responsible AI limits", "Some face recognition and sensitive attribute capabilities require approval or are limited", "Use only for approved, responsible scenarios" ]
        ]
      },
      points: [
        "Choose Face service when the scenario is about faces as identities or face-specific analysis, not generic objects.",
        "Microsoft restricts some facial recognition features to support responsible AI. On the exam, do not choose Face for broad surveillance-style use cases."
      ]
    },
    {
      heading: "Custom Vision",
      intro: "Use Custom Vision when built-in models do not know your specific categories or objects.",
      table: {
        headers: ["Project type", "Training data", "Output"],
        rows: [
          ["Image classification", "Images tagged with the correct class", "One or more custom labels for the image"],
          ["Object detection", "Images with tagged objects and bounding boxes", "Custom labels plus bounding boxes"],
          ["Multiclass classification", "Each image belongs to one class", "Exactly one predicted class"],
          ["Multilabel classification", "Each image can have multiple tags", "Multiple predicted tags"],
          ["Exported model", "A trained Custom Vision model", "Can run at the edge in supported formats" ]
        ]
      },
      points: [
        "Custom Vision provides a low-code way to train custom image classification and object detection models.",
        "Use it for organization-specific products, defects, logos, or parts that built-in Azure AI Vision may not recognize."
      ],
      tip: "If the question says **train with your own labeled images**, the answer is usually Custom Vision."
    },
    {
      heading: "Computer vision decision guide",
      table: {
        headers: ["Scenario", "Choose"],
        rows: [
          ["Generate a caption and tags for uploaded vacation photos", "Azure AI Vision image analysis"],
          ["Read serial numbers from machine labels", "Azure AI Vision OCR / Read"],
          ["Extract invoice totals and vendor names", "Azure AI Document Intelligence"],
          ["Train a model to detect defects on a custom assembly line", "Custom Vision object detection"],
          ["Train a model to classify medical device images by device type", "Custom Vision image classification"],
          ["Verify that a selfie matches an account holder photo", "Azure AI Face verification"],
          ["Detect how many people crossed a doorway in video", "Azure AI Vision spatial analysis" ]
        ]
      },
      callout: "AI-900 rarely asks you to design model architecture. It usually asks which **service** or **feature** fits a scenario."
    },
    {
      heading: "Exam skills mapping",
      intro: "This section maps to the official **computer vision solutions** and **Azure tools/services** objectives:",
      points: [
        "Identify common computer vision workloads: image classification, object detection, OCR, and facial detection or analysis.",
        "Identify Azure AI Vision capabilities: image analysis with tags, captions, objects, OCR / Read, and spatial analysis.",
        "Identify Azure AI Face capabilities: detection, verification, identification, and supported attributes, including responsible-AI limitations.",
        "Identify Custom Vision for training custom image classification and object detection models.",
        "Distinguish Azure AI Document Intelligence from Vision OCR for forms, key-value pairs, tables, and structured document extraction."
      ]
    }
  ],

  flashcards: [
    { front: "Image classification vs object detection — the one-line difference", back: "Classification labels the **whole image**. Object detection labels **each object** and returns a bounding box or location." },
    { front: "Which capability reads printed or handwritten text from images?", back: "**OCR**, usually Azure AI Vision OCR / Read, extracts lines and words from images or documents." },
    { front: "Which Azure service analyzes images for tags, captions, objects, and OCR?", back: "**Azure AI Vision** — the general-purpose computer vision service." },
    { front: "When do you choose Custom Vision?", back: "When you need to train a model on your own labeled images for custom **classification** or **object detection**." },
    { front: "Which service extracts invoice totals, form fields, tables, and key-value pairs?", back: "**Azure AI Document Intelligence** — use it for structured documents and forms, not just raw OCR text." },
    { front: "What does object detection return that classification does not?", back: "A label for each detected object plus a **bounding box** or location coordinates." },
    { front: "A model decides whether an image is a passport, driver license, or receipt. Which workload?", back: "**Image classification** — one category describes the whole image." },
    { front: "A solution must find each product on a retail shelf and count them. Which workload?", back: "**Object detection** — counting instances requires locating each product." },
    { front: "A solution reads a handwritten delivery note. Which capability?", back: "**OCR / Read** in Azure AI Vision, because the goal is raw text extraction." },
    { front: "A solution extracts vendor, invoice number, due date, and total. Which service?", back: "**Azure AI Document Intelligence**, because the goal is structured document fields." },
    { front: "Which Azure service verifies whether two face images are the same person?", back: "**Azure AI Face** with face verification." },
    { front: "Face detection vs face identification", back: "Detection locates faces. Identification matches a detected face to a known person in a registered group." },
    { front: "What responsible-AI caution applies to Face service?", back: "Some face recognition and sensitive attribute features are limited or require approval; use them only for responsible, approved scenarios." },
    { front: "What does Azure AI Vision image analysis generate?", back: "Tags, captions, dense captions, object/person detections, categories, confidence scores, and related image metadata." },
    { front: "Which capability detects people movement or occupancy in physical spaces?", back: "**Spatial analysis** in Azure AI Vision scenarios." },
    { front: "Custom Vision classification vs Custom Vision object detection", back: "Classification predicts image labels. Object detection predicts labels plus bounding boxes for custom objects." },
    { front: "Multiclass vs multilabel classification", back: "Multiclass predicts one class per image. Multilabel allows multiple tags on the same image." },
    { front: "What exam clue points to object detection?", back: "Words like **locate**, **count**, **coordinates**, **bounding box**, or **where in the image**." },
    { front: "What exam clue points to OCR?", back: "Words like **read text**, **printed**, **handwritten**, **scan**, **license plate**, or **serial number**." },
    { front: "What exam clue points to Document Intelligence instead of OCR?", back: "Words like **forms**, **key-value pairs**, **tables**, **invoice fields**, or **structured extraction**." },
    { front: "What exam clue points to Azure AI Vision instead of Custom Vision?", back: "Use built-in Vision when generic image tags, captions, objects, or OCR are enough and no custom training is required." },
    { front: "What exam clue points to Custom Vision instead of built-in Vision?", back: "The scenario says the organization must train on its own labeled examples, such as custom products, parts, or defects." }
  ],

  questions: [
    {
      id: "cv-q1", type: "single",
      question: "A mobile app must determine whether each uploaded photo is a passport, a driver license, or a receipt. It does not need object coordinates. Which computer vision workload fits best?",
      options: ["Object detection", "Image classification", "OCR", "Spatial analysis"],
      correct: [1],
      explanation: "The goal is to assign one category to the whole image, so this is image classification. Object detection would be needed only if the app had to locate items within the image.",
      tip: "Whole-image label = classification. Location or bounding boxes = object detection."
    },
    {
      id: "cv-q2", type: "single",
      question: "A retailer wants to identify every bottle on a shelf image and return the location of each bottle. Which workload should be used?",
      options: ["Image classification", "Object detection", "OCR", "Face verification"],
      correct: [1],
      explanation: "Object detection returns a label and bounding box for each detected object. The requirement to identify every bottle and return its location makes classification insufficient.",
      tip: "Every item plus where it is in the image means object detection."
    },
    {
      id: "cv-q3", type: "single",
      question: "A warehouse app needs to read printed serial numbers from photos of equipment labels. Which Azure AI Vision capability should it use?",
      options: ["OCR / Read", "Face detection", "Image classification", "Spatial analysis"],
      correct: [0],
      explanation: "OCR, including the Read capability in Azure AI Vision, extracts printed or handwritten text from images. Serial numbers on labels are a text-reading scenario.",
      tip: "If the scenario says read text from an image, choose OCR / Read."
    },
    {
      id: "cv-q4", type: "single",
      question: "A company wants to generate tags and a short natural-language caption for images uploaded by customers. Which service is the best fit?",
      options: ["Azure AI Vision image analysis", "Azure AI Document Intelligence", "Azure AI Speech", "Azure AI Translator"],
      correct: [0],
      explanation: "Azure AI Vision image analysis can generate tags, captions, and object/person detections for images. Document Intelligence is for structured documents, not general photo captioning.",
      tip: "Tags and captions for photos point to Azure AI Vision image analysis."
    },
    {
      id: "cv-q5", type: "single",
      question: "A finance department must extract invoice number, vendor name, total amount, and line items from scanned invoices. Which service should it use?",
      options: ["Azure AI Vision OCR only", "Azure AI Document Intelligence", "Azure AI Face", "Custom Vision image classification"],
      correct: [1],
      explanation: "Document Intelligence is designed for structured document extraction, including fields, tables, and key-value pairs from invoices. OCR alone reads text but does not understand invoice fields.",
      tip: "Business forms and key-value fields = Document Intelligence, not plain OCR."
    },
    {
      id: "cv-q6", type: "single",
      question: "A manufacturer has thousands of labeled images of its own product defects and wants to train a model to find each defect location. Which service and project type fit?",
      options: ["Azure AI Vision image analysis", "Custom Vision object detection", "Azure AI Face identification", "Document Intelligence custom extraction"],
      correct: [1],
      explanation: "The company needs a custom model trained on its own labeled images and must locate each defect, so Custom Vision object detection is the right fit.",
      tip: "Custom labeled images plus bounding boxes or locations = Custom Vision object detection."
    },
    {
      id: "cv-q7", type: "multi",
      question: "Which outputs are typical of object detection? (Select all that apply.)",
      options: ["A predicted label for each detected object", "A bounding box or location for each object", "The translated text of the image", "A confidence score for detections"],
      correct: [0, 1, 3],
      explanation: "Object detection commonly returns object labels, bounding boxes or coordinates, and confidence scores. Translating text is a language or Translator capability, not object detection.",
      tip: "For object detection, think label plus where plus confidence."
    },
    {
      id: "cv-q8", type: "single",
      question: "A photo app must automatically blur all visible faces in uploaded images. Which capability is most directly required?",
      options: ["Face detection", "Face identification", "Image classification", "Document Intelligence"],
      correct: [0],
      explanation: "To blur faces, the app must first locate faces in the image. Face detection provides face locations; identification is only needed to match faces to known people.",
      tip: "Blur or crop faces needs detection, not identification."
    },
    {
      id: "cv-q9", type: "single",
      question: "An access app compares a user's live selfie to the photo stored in that user's profile to decide whether they are the same person. Which Face service capability is this?",
      options: ["Face detection", "Face verification", "Face identification", "Spatial analysis"],
      correct: [1],
      explanation: "Face verification compares two face images and returns whether they likely belong to the same person. Identification searches a group of known people to find a match.",
      tip: "One-to-one face comparison = verification. One-to-many search = identification."
    },
    {
      id: "cv-q10", type: "single",
      question: "A security desk wants to match a detected face against a registered set of employees to find which employee it is. Which capability is involved?",
      options: ["Face identification", "OCR", "Image classification", "Object detection"],
      correct: [0],
      explanation: "Face identification matches a detected face to a known person in a group. Verification would compare only two specific faces.",
      tip: "Known group lookup = identification."
    },
    {
      id: "cv-q11", type: "single",
      question: "A smart building solution analyzes camera video to count people entering a room and detect line-crossing events. Which Azure AI Vision capability is most relevant?",
      options: ["Spatial analysis", "Document Intelligence", "Custom Vision classification", "Face verification"],
      correct: [0],
      explanation: "Spatial analysis is used for people presence, movement, occupancy, and line-crossing scenarios in physical spaces. The scenario is not about documents, custom labels, or identity matching.",
      tip: "Occupancy and movement in physical space point to spatial analysis."
    },
    {
      id: "cv-q12", type: "single",
      question: "A developer needs a low-code way to train a model that classifies images of company-specific machine parts. Which Azure service should be chosen?",
      options: ["Custom Vision", "Azure AI Translator", "Azure AI Speech", "Azure AI Document Intelligence"],
      correct: [0],
      explanation: "Custom Vision supports custom image classification and object detection using labeled training images. Translator and Speech do not analyze images, and Document Intelligence is for forms.",
      tip: "Company-specific image labels with custom training = Custom Vision."
    },
    {
      id: "cv-q13", type: "single",
      question: "A model trained in Custom Vision must assign exactly one label, such as apple, banana, or orange, to each image. Which project style is this?",
      options: ["Multilabel classification", "Multiclass classification", "Object detection", "OCR"],
      correct: [1],
      explanation: "Multiclass classification means each image belongs to exactly one class. Multilabel classification allows multiple tags for the same image.",
      tip: "One image, exactly one class = multiclass."
    },
    {
      id: "cv-q14", type: "single",
      question: "A wildlife project tags each image with all animals present, such as deer and bird in the same photo, but does not need bounding boxes. Which project style fits?",
      options: ["Multilabel image classification", "Multiclass image classification", "Object detection", "Face identification"],
      correct: [0],
      explanation: "Multilabel classification allows multiple labels for one image without requiring object coordinates. Object detection would be needed if the locations of each animal were required.",
      tip: "Multiple labels but no boxes = multilabel classification."
    },
    {
      id: "cv-q15", type: "multi",
      question: "Which scenarios are best solved with Azure AI Vision OCR / Read rather than Azure AI Document Intelligence? (Select all that apply.)",
      options: ["Read text from a photographed street sign", "Extract the total and vendor from an invoice", "Read a handwritten note image", "Read a serial number printed on a device label"],
      correct: [0, 2, 3],
      explanation: "Vision OCR / Read is appropriate for raw text extraction from signs, notes, and labels. Extracting invoice fields such as total and vendor is a structured document scenario for Document Intelligence.",
      tip: "Raw text extraction = OCR. Named business fields from forms = Document Intelligence."
    },
    {
      id: "cv-q16", type: "single",
      question: "A built-in Azure service must read printed and handwritten text from images and return text locations. No custom form fields are needed. Which service should be used?",
      options: ["Azure AI Vision", "Azure AI Language", "Azure AI Speech", "Azure AI Translator"],
      correct: [0],
      explanation: "Azure AI Vision includes OCR / Read capabilities for extracting printed and handwritten text with location information from images. The other services are for text, speech, or translation workloads.",
      tip: "Images plus text extraction means Azure AI Vision OCR."
    },
    {
      id: "cv-q17", type: "single",
      question: "A team wants to use built-in AI to detect common objects and generate captions for uploaded photos, with no model training. Which option is best?",
      options: ["Custom Vision", "Azure AI Vision image analysis", "Azure AI Document Intelligence", "Azure AI Face verification"],
      correct: [1],
      explanation: "Azure AI Vision image analysis provides built-in image tags, captions, and object detection. Custom Vision is for training custom models with labeled images.",
      tip: "No custom training and generic photo analysis = Azure AI Vision image analysis."
    },
    {
      id: "cv-q18", type: "single",
      question: "A company asks for broad, unapproved facial recognition across public spaces. What should you remember about Azure AI Face?",
      options: ["All face recognition features are unrestricted", "Some face recognition scenarios and attributes are limited by responsible-AI controls", "Face service is only for OCR", "Face service trains invoice models"],
      correct: [1],
      explanation: "Microsoft applies responsible-AI limits to some Face capabilities, especially recognition and sensitive attributes. AI-900 expects awareness that face features must be used responsibly and may require approval.",
      tip: "Face recognition is a responsible-AI-sensitive area; do not treat it as unrestricted surveillance technology."
    },
    {
      id: "cv-q19", type: "multi",
      question: "Which statements correctly distinguish common computer vision workloads? (Select all that apply.)",
      options: ["Image classification labels the whole image", "Object detection returns bounding boxes for objects", "OCR translates speech into text", "Face detection can locate faces in an image"],
      correct: [0, 1, 3],
      explanation: "Classification labels an image, object detection locates objects with bounding boxes, and face detection locates faces. OCR reads text from images; speech-to-text is a Speech service capability.",
      tip: "Watch for cross-domain distractors like speech-to-text in a vision question."
    },
    {
      id: "cv-q20", type: "single",
      question: "An insurance app must determine whether a car photo shows damage or no damage. It only needs a category for the entire photo. Which workload is best?",
      options: ["Image classification", "Object detection", "Face identification", "Spatial analysis"],
      correct: [0],
      explanation: "The app needs one category for the whole image, damaged or not damaged, so image classification is the correct workload. Object detection would be needed to locate each damaged area.",
      tip: "Single decision about the whole image = classification."
    },
    {
      id: "cv-q21", type: "multi",
      question: "Which scenarios are good matches for Custom Vision? (Select all that apply.)",
      options: ["Train a model to classify company-specific product images", "Train a model to detect custom defects with bounding boxes", "Use a built-in model to translate text into French", "Use labeled images to recognize a logo not covered by generic models"],
      correct: [0, 1, 3],
      explanation: "Custom Vision is for training custom image classification or object detection models with labeled images. Translating text into French is a Translator scenario, not computer vision.",
      tip: "Custom labeled images are the key clue for Custom Vision."
    },
    {
      id: "cv-q22", type: "single",
      question: "A company scans completed paper forms and wants to extract each field name and value into a database. Which Azure AI service best fits?",
      options: ["Azure AI Document Intelligence", "Azure AI Vision image captions", "Azure AI Face detection", "Azure AI Translator"],
      correct: [0],
      explanation: "Document Intelligence is built for forms, key-value pairs, tables, and structured extraction into downstream systems. Image captions and Face detection do not extract form fields.",
      tip: "Forms to database fields = Document Intelligence."
    }
  ]
});
