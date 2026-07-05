# 🚀 AI Interview Report Generator

An AI-powered full-stack web application that helps candidates prepare for technical interviews by analyzing their resume and target job description. The application generates personalized technical and behavioral interview questions, provides model answers, identifies skill gaps, creates a preparation roadmap, and generates an ATS-friendly resume.

---

## 📌 Overview

Preparing for interviews often requires searching multiple resources for questions, answers, and study plans. This application simplifies the process by using AI to generate personalized interview preparation content based on the candidate's profile and the target job description.

The platform enables users to:

- Upload their resume or provide a self-description
- Paste a target job description
- Generate personalized interview questions
- View AI-generated model answers
- Analyze job match score
- Identify missing skills
- Receive a structured preparation roadmap
- Generate and download an ATS-friendly resume

---

## ✨ Features

- 🔐 User Authentication (Register & Login)
- 📄 Resume Upload (PDF/DOCX)
- 📝 Job Description Analysis
- 🤖 AI-Generated Technical Interview Questions
- 💬 AI-Generated Behavioral Interview Questions
- 💡 Model Answers with Interview Intent
- 📊 Match Score Analysis
- 🎯 Skill Gap Identification
- 🗺️ Personalized Preparation Roadmap
- 📄 ATS-Friendly Resume Generation
- ⬇️ Resume PDF Download
- 📱 Responsive User Interface

---

# 🛠️ Tech Stack

### Frontend

- React.js
- React Router
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### AI

- Google Gemini API

### Other Tools

- JWT Authentication
- Multer
- REST API

---

# 📂 Project Structure

```
AI-Interview-Report-Generator/
│
├── Frontend/
│   ├── .gitignore
│   ├── src/
│   ├── public/
│   └── package.json
│
├── Backend/
│   ├── .gitignore
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── ...
│
├── screenshots/
│   ├── login-page.png
│   ├── create-interview-plan.png
│   ├── technical-questions.png
│   ├── preparation-roadmap.png
│   └── generated-resume.png
│
└── README.md

```

---

# ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/your-username/ai-interview-report-generator.git
```

### Navigate to the project

```bash
cd ai-interview-report-generator
```

### Install Frontend Dependencies

```bash
cd Frontend
npm install
```

### Install Backend Dependencies

```bash
cd ../Backend
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the **Backend** directory.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key
```

---

# ▶️ Running the Application

### Start Backend

```bash
cd Backend
npm run dev
```

### Start Frontend

```bash
cd Frontend
npm run dev
```

---

# 📸 Screenshots

## Login

Secure authentication for registered users.

![Login](./screenshots/login-page.png)

---

## Create Interview Strategy

Upload a resume, paste a job description, or provide a self-description to generate a personalized interview plan.

![Interview Strategy](./screenshots/create-interview-plan.png)

---

## Technical Interview Questions

AI-generated technical interview questions with interview intent and suggested model answers.

![Technical Questions](./screenshots/technical-questions.png)

---

## Personalized Preparation Roadmap

A customized study roadmap with job match score and identified skill gaps.

![Roadmap](./screenshots/preparation-roadmap.png)

---

## ATS-Friendly Resume

Generate and download a professional ATS-friendly resume.

![Generated Resume](./screenshots/generated-resume.png)

---

# 🔄 Application Workflow

```
User Login/Register
        │
        ▼
Upload Resume
        │
        │
or
        │
Provide Self Description
        │
        ▼
Paste Job Description
        │
        ▼
AI Processing
        │
        ├── Technical Questions
        ├── Behavioral Questions
        ├── Model Answers
        ├── Match Score
        ├── Skill Gap Analysis
        ├── Preparation Roadmap
        └── ATS Resume Generation
```

---

# 🎯 Future Enhancements

- Voice-based mock interviews
- AI interview evaluation
- Company-specific interview preparation
- Interview history dashboard
- Progress tracking
- Dark/Light theme support

---

# 🤝 Contributing

Contributions are welcome.

If you'd like to improve this project:

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Open a Pull Request

---

# 👩‍💻 Author

**Anika**

B.Tech Computer Science Engineering (AI & Data Science)

Passionate about Full Stack Development, Artificial Intelligence, and Software Engineering.

If you found this project useful, consider giving it a ⭐ on GitHub.