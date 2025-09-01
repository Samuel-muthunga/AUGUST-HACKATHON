🌿 MindEase AI – Daily Check-in App

An AI-powered wellness companion that helps users track their mood, reflect daily, and receive supportive AI feedback.
Built with Flask, MySQL, and LLMs (ChatGPT / HuggingFace), with IntaSend payments integration.

🚀 Features

✅ Daily AI Check-in: Chat-like interface where users can express feelings.

✅ AI Responses: Powered by OpenAI GPT (gpt-4o-mini) or HuggingFace models.

✅ Data Storage: All chats and check-ins securely stored in MySQL.

✅ Payments Integration: IntaSend API for subscriptions and M-Pesa payments.

✅ Responsive Frontend: Simple UI with HTML, CSS, and JavaScript.

🏗️ Tech Stack

Frontend: HTML + CSS + JavaScript

Backend: Python (Flask, Flask-CORS)

Database: MySQL (with connection pooling)

AI: OpenAI GPT / HuggingFace models

Payments: IntaSend SDK (intasend-python)

📂 Project Structure
├── app.py             # Flask backend (API + AI + Payments)
├── index.html         # Frontend UI
├── styles.css         # Styling
├── script.js          # Client-side logic (chat + check-in)
├── requirements.txt   # Python dependencies
├── README.md          # Project documentation
└── .env               # Environment variables (not committed)

⚙️ Setup & Installation
1. Clone the repository
git clone https://github.com/yourusername/mindease-ai.git
cd mindease-ai

2. Create virtual environment
python -m venv venv
source venv/bin/activate   # macOS/Linux
venv\Scripts\activate      # Windows

3. Install dependencies
pip install -r requirements.txt

4. Configure environment

Create a .env file in the project root:

# Database
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=1234
MYSQL_DATABASE=mindease

# OpenAI / HuggingFace
OPENAI_API_KEY=sk-xxxx
HF_API_KEY=your_huggingface_key

# IntaSend
INTASEND_PUB_KEY=ISPubKey_live_xxxxx
INTASEND_SECRET_KEY=ISSecretKey_live_xxxxx
INTASEND_TEST=false

5. Run backend
python app.py


Backend runs on: http://localhost:5000

6. Open frontend

Open index.html in a browser (or serve with Live Server).

💳 Payments (IntaSend)

Payments handled via /pay endpoint.

Example request:

POST http://localhost:5000/pay
Content-Type: application/json

{
  "email": "customer@example.com",
  "amount": 100,
  "currency": "KES"
}


👉 Use phone_number for M-Pesa STK Push.

📊 Database Schema

users: stores user IDs.

chat_messages: stores conversation logs (user + AI).

(optional) payments: can be extended to track successful IntaSend transactions.

🔮 Roadmap

 Add subscription/paywall for premium features

 User analytics dashboard (mood trends, progress)

 Deploy to cloud (Heroku/Render + PlanetScale/MySQL)

 Mobile app (React Native / Flutter)

🤝 Contributing

Pull requests are welcome. Please fork the repo and open a PR.

📜 License

MIT License © 2025 samuel
