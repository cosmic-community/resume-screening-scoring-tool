# Resume Screening & Scoring Tool

![App Preview](https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&h=300&fit=crop&auto=format)

A responsive resume scoring dashboard that compares resumes against Cosmic-powered job roles, calculates weighted relevance scores, highlights matched and missing skills, and recommends improvements.

## Features
- Role-based resume scoring with weighted skills
- Synonym-aware keyword matching
- Skill frequency and experience bonus scoring
- Strength level indicator (Poor → Excellent)
- Visual score dashboard with charts and progress bars
- Improvement suggestions based on missing high-impact skills

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=699e8efd215d7abd08a31bf0&clone_repository=699e904f215d7abd08a3201c)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Project Title: Resume Screening & Scoring Tool
Objective:
Develop a web-based tool that accepts resume text input and evaluates it against a selected job role. The system should generate a relevance score, highlight matched and missing keywords, and provide improvement suggestions.
🧩 Core Features (MVP)
Resume text input field
Job role selection dropdown
Predefined job-role skill database
Keyword matching logic
Relevance score calculation (percentage)
🚀 Additional Smart Features
1️⃣ Skill Weightage System
Assign different weights to important skills.
Score should be calculated based on weighted keywords.
2️⃣ Synonym Matching
Support alternative terms. Example:
JavaScript → JS
React → ReactJS
SQL → MySQL, PostgreSQL
3️⃣ Matched & Missing Highlight
Highlight matched keywords in green.
Highlight missing keywords in red.
4️⃣ Skill Frequency Detection
Increase score slightly if a skill appears multiple times.
5️⃣ Resume Strength Level Indicator
0–40% → Poor
40–70% → Average
70–85% → Good
85%+ → Excellent
6️⃣ Improvement Suggestions
Automatically suggest missing high-weight skills.
Example: “Adding React and API experience will improve your score.”
7️⃣ Experience Detection Bonus
If resume mentions:
“X years experience”
“Internship”
“Project”
Add small bonus score.
8️⃣ Visual Dashboard
Display:
Progress bar for score
Pie chart (Matched vs Missing)
Skill breakdown chart
🧠 Scoring Formula
Weighted Score =
(sum of matched skill weights / total skill weights) × 100
bonus for experience
bonus for frequency
💻 Suggested Tech Stack
Frontend: HTML, CSS, JavaScript
Backend: Python (Flask)
Optional: Streamlit for faster UI
Optional: NLP using TF-IDF or cosine similarity
🎯 Expected Output
Relevance Score (percentage)
Resume Strength Level
Matched Skills List
Missing Skills List
Improvement Suggestions
Visual Score Dashboard"

### Code Generation Prompt

> Based on the content model I created for "Project Title: Resume Screening & Scoring Tool
Objective:
Develop a web-based tool that accepts resume text input and evaluates it against a selected job role. The system should generate a relevance score, highlight matched and missing keywords, and provide improvement suggestions.
🧩 Core Features (MVP)
Resume text input field
Job role selection dropdown
Predefined job-role skill database
Keyword matching logic
Relevance score calculation (percentage)
🚀 Additional Smart Features
1️⃣ Skill Weightage System
Assign different weights to important skills.
Score should be calculated based on weighted keywords.
2️⃣ Synonym Matching
Support alternative terms. Example:
JavaScript → JS
React → ReactJS
SQL → MySQL, PostgreSQL
3️⃣ Matched & Missing Highlight
Highlight matched keywords in green.
Highlight missing keywords in red.
4️⃣ Skill Frequency Detection
Increase score slightly if a skill appears multiple times.
5️⃣ Resume Strength Level Indicator
0–40% → Poor
40–70% → Average
70–85% → Good
85%+ → Excellent
6️⃣ Improvement Suggestions
Automatically suggest missing high-weight skills.
Example: “Adding React and API experience will improve your score.”
7️⃣ Experience Detection Bonus
If resume mentions:
“X years experience”
“Internship”
“Project”
Add small bonus score.
8️⃣ Visual Dashboard
Display:
Progress bar for score
Pie chart (Matched vs Missing)
Skill breakdown chart
🧠 Scoring Formula
Weighted Score =
(sum of matched skill weights / total skill weights) × 100
bonus for experience
bonus for frequency
💻 Suggested Tech Stack
Frontend: HTML, CSS, JavaScript
Backend: Python (Flask)
Optional: Streamlit for faster UI
Optional: NLP using TF-IDF or cosine similarity
🎯 Expected Output
Relevance Score (percentage)
Resume Strength Level
Matched Skills List
Missing Skills List
Improvement Suggestions
Visual Score Dashboard", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed globally

### Installation
```bash
bun install
bun run dev
```

## Cosmic SDK Examples
```typescript
import { cosmic } from '@/lib/cosmic'

export async function getJobRoles() {
  const response = await cosmic.objects.find({ type: 'job-roles' }).depth(1)
  return response.objects
}
```

## Cosmic CMS Integration
This app uses the **job-roles** and **app-settings** object types in Cosmic. Job role skills power the matching engine, and app settings control thresholds, experience bonuses, and frequency bonuses.

Learn more at https://www.cosmicjs.com/docs.

## Deployment Options
- **Vercel**: Recommended for Next.js
- **Netlify**: Works for static hosting with environment variables set in the dashboard

Make sure to set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting environment.
<!-- README_END -->