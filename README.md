# Lumina Skincare - AI-Powered Routine Assistant 🧪✨

Lumina is a state-of-the-art skincare assistant that blends **Modern Web UI**, **Heuristic Image Analysis**, and **Gemini AI** to deliver professional-grade skincare routines. 

---

## 🚀 Key Features

### 🧠 Triple-Core Analysis
1. **Interactive Questionnaire**: Deep-dive into lifestyle, climate, and sensitivity.
2. **Smart Skin Scan**: Deterministic rule-based analysis of oiliness, redness, and texture using `sharp`.
3. **Gemini AI Integration**: Real-time generation of routines featuring specific active ingredients (Retinol, Niacinamide, etc.) and safety rationale.

### 🔐 Secure & Persistent
- **Full-Stack Auth**: Secure JWT-based signup/login with Bcrypt password hashing.
- **Account Persistence**: Every routine generated is saved to your MongoDB Atlas account forever.
- **Dynamic Navbar**: Real-time session sync with personalized welcome messages.

### 💅 Premium Design
- **Glassmorphism UI**: High-end aesthetic built with React and Tailwind CSS.
- **Dynamic UX**: Animated progress bars, smooth transitions, and responsive mobile-first design.

---

## 🛠 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React, Axios.
- **Backend**: Node.js, Express, Mongoose, Multer, @google/generative-ai.
- **Image Processing**: Sharp (High-performance Node.js image processing).
- **Database**: MongoDB Atlas.

---

## 🚦 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account
- Google Gemini API Key ([Get it here](https://aistudio.google.com/app/apikey))

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/lumina-skincare.git
cd lumina-skincare
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in `/server` (use `.env.example` as a template):
```env
PORT=5000
MONGODB_URI=your_atlas_connection_string
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_key
```
Run development server: `npm run dev`

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
Accessible at: `http://localhost:5173`

---

## 📁 Project Structure
- `/client`: Vite + React frontend application.
- `/server`: Node.js + Express backend.
- `/server/services/geminiService.js`: AI logic and prompt engineering.
- `/server/services/imageAnalysis.js`: Heuristic skin scanning logic.
- `/server/models`: Mongoose schemas for Users and Analysis.

---

## ⚠️ Medical Disclaimer
Lumina provides smart estimations and AI-suggested routines for educational purposes. It is **NOT** a substitute for professional medical advice, diagnosis, or treatment. Always consult a board-certified dermatologist for medical skin concerns.

---

## 📜 License
MIT License. Free to use and modify.
