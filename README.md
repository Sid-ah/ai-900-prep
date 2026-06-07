# AI-900 Study Hub

A self-contained website to prepare for **AI-900: Microsoft Azure AI Fundamentals**.

Organized by exam domain, each section has **study notes**, **flashcards** for fast recall, and a **randomized practice quiz** that checks your answer, explains *why* it's right or wrong, and gives a **tip on how to pick the correct option**.

## How to run

No build step, no dependencies. Either:

- **Just open it:** double-click `index.html` (works from `file://`), **or**
- **Serve it locally** (recommended):
  ```bash
  cd ai-900-prep
  python3 -m http.server 8900
  ```
  then open http://localhost:8900

## Features

- **Sections by domain** — AI Workloads & Responsible AI (15–20%), Machine Learning (15–20%), Computer Vision (15–20%), Natural Language Processing (15–20%), Generative AI (20–25%).
- **Study Notes** — concise decision tables, scenario triggers, and exam tips per topic.
- **Flashcards** — click to flip, shuffle, mark as known.
- **Quizzes** — pick 5/10/15/20 or all; each attempt pulls a **random set** and **shuffles answer order**, so retakes are always different.
- **Answer checking** — instant right/wrong, an **explanation**, and a **"how to pick the right answer"** tip.
- **🎓 Mock Exam** — 30 timed questions drawn across all domains (weighted like the real exam) with a **per-domain breakdown**.
- **Progress tracking**, light/dark theme, responsive layout.

## How to study

1. Read the **Study Notes** for a section.
2. Drill the **Flashcards** until recall is automatic.
3. Take the **Quiz** and review every explanation and tip.
4. **Retake** for a fresh random set; aim for **80%+** before exam day (pass mark is 700/1000 = 70%).

## Structure

```
index.html                 App shell + section script tags
css/styles.css             Theme + layout
js/engine.js               Registry, router, flashcards, quiz engine, progress
data/section-*.js          One file per section (notes, flashcards, question bank)
```

Each section registers itself via `StudyHub.registerSection({...})`. Edit a `data/section-*.js` file to change content.

## Content source

Built and organized around Microsoft's official **[AI-900 skills outline](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-900)** (skills measured as of May 2, 2025).
