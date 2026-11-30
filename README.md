# 🤖 AI Job Search Agent

An AI-powered Job Search Agent built using **Node.js, JavaScript, Google Gemini, and Function Calling**.

This project demonstrates how an AI agent can interact with external APIs, retrieve job opportunities, process job data, and generate structured AI-powered job summaries.

## 🚀 Project Overview

The AI Job Search Agent automates the initial job discovery process.

Instead of manually searching through multiple job listings, this agent fetches available jobs from an external job API and uses Google Gemini to process and summarize relevant opportunities.

## ✨ Features

- Fetch job listings using the Arbeitnow API.
- Retrieve multiple job opportunities.
- Filter job listings based on relevant criteria.
- Integrate Google Gemini for AI-powered responses.
- Implement Function Calling for tool execution.
- Generate structured job summaries.
- Display job titles, company names, locations, and application links.

## 🛠️ Tech Stack

- JavaScript (ES6+)
- Node.js
- Google Gemini API
- Gemini Function Calling
- Arbeitnow Job API
- REST API
- dotenv

## 📁 Project Structure

```text
AI-Job-Search-Agent/
│
├── config/
│   └── gemini.js
│
├── src/
│   ├── agents/
│   │   └── jobAgent.js
│   │
│   ├── tools/
│   │   └── searchJobs.js
│   │
│   └── services/
│       └── geminiRequest.js
│
├── .env
├── .gitignore
├── package.json
├── server.js
├── testAgent.js
└── testGemini.js
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd AI-Job-Search-Agent
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from Google AI Studio:

https://aistudio.google.com/

### 5. Run the Project

Use the entry point configured in your package.json.

For example:

```bash
node server.js
```

Or run the agent test:

```bash
node testAgent.js
```

## 🧠 How It Works

1. The agent requests job listings from the Arbeitnow API.
2. The API returns available job data.
3. The application processes and filters the job listings.
4. Google Gemini receives the relevant information.
5. Function Calling connects the AI model with the job-search tool.
6. Gemini generates structured job summaries.
7. The application displays the job information and application links.

## 🔮 Future Enhancements

- Search jobs by role and location.
- Remote and experience-level filters.
- AI-based resume analysis.
- Resume-to-job matching.
- Skill gap analysis.
- Job application tracking.
- React-based dashboard.

## 🎯 Learning Outcomes

Through this project, I explored:

- Building AI agents using LLMs.
- Integrating external REST APIs.
- Understanding Function Calling.
- Connecting AI models with external tools.
- Processing real-world API responses.
- Building AI-powered automation workflows.

## 👩‍💻 Author

Developed as part of my learning journey in Generative AI and Agentic AI.

**Technologies:** JavaScript | Node.js | Gemini AI | Function Calling

---

⭐ If you find this project interesting, feel free to explore the repository!
