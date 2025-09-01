# app.py
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import mysql.connector
from mysql.connector import pooling
from openai import OpenAI
import requests
from intasend import APIService  # <-- IntaSend SDK

load_dotenv()

# --- IntaSend Setup ---
INTASEND_PUB_KEY = os.getenv("ISPubKey_live_93ebbc89-127a-4d87-a8e0-291592a8552a")
INTASEND_SECRET_KEY = os.getenv("ISSecretKey_live_817d34be-f8f2-4479-9042-462be067d126Y")
IS_TEST = os.getenv("INTASEND_TEST", "false").lower() == "true"

inta_api = APIService(token=INTASEND_SECRET_KEY, publishable_key=INTASEND_PUB_KEY, test=IS_TEST)

# --- DB setup ---
DB_CONFIG = {
    "host": os.getenv("MYSQL_HOST", "localhost"),
    "port": int(os.getenv("MYSQL_PORT", "3306")),
    "user": os.getenv("MYSQL_USER", "root"),
    "password": os.getenv("MYSQL_PASSWORD", "1234"),
    "database": os.getenv("MYSQL_DATABASE", "mindease"),
}
pool = pooling.MySQLConnectionPool(pool_name="mypool", pool_size=5, **DB_CONFIG)

# --- LLM keys ---
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
HF_API_KEY = os.getenv("HF_API_KEY")
openai_client = OpenAI(api_key=OPENAI_API_KEY) if OPENAI_API_KEY else None

app = Flask(__name__)
CORS(app)


# ----------------- Helpers -----------------
def get_conn():
    return pool.get_connection()

def save_message(user_id, sender, message):
    conn = get_conn()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO chat_messages (user_id, sender, message) VALUES (%s, %s, %s)",
        (user_id, sender, message),
    )
    conn.commit()
    cur.close()
    conn.close()

def get_or_create_user(user_ext_id):
    conn = get_conn()
    cur = conn.cursor()
    cur.execute("SELECT id FROM users WHERE external_user_id=%s", (user_ext_id,))
    row = cur.fetchone()
    if row:
        uid = row[0]
    else:
        cur.execute("INSERT INTO users (external_user_id) VALUES (%s)", (user_ext_id,))
        conn.commit()
        uid = cur.lastrowid
    cur.close(); conn.close()
    return uid


# ----------------- Chat Route -----------------
@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_ext_id = data.get("user_id", "guest_001")
    user_msg = data.get("message", "").strip()
    if not user_msg:
        return jsonify({"error": "empty message"}), 400

    uid = get_or_create_user(user_ext_id)
    save_message(uid, "user", user_msg)

    # Default AI reply
    ai_reply = "Hmm, let me think about that..."

    try:
        if OPENAI_API_KEY:
            resp = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "You are a kind wellness coach."},
                    {"role": "user", "content": user_msg},
                ],
            )
            ai_reply = resp.choices[0].message.content
        elif HF_API_KEY:
            resp = requests.post(
                "https://api-inference.huggingface.co/models/facebook/blenderbot-400M-distill",
                headers={"Authorization": f"Bearer {HF_API_KEY}"},
                json={"inputs": user_msg},
            )
            ai_reply = resp.json()[0]["generated_text"]
    except Exception as e:
        ai_reply = f"AI error: {str(e)}"

    save_message(uid, "ai", ai_reply)
    return jsonify({"reply": ai_reply})


# ----------------- IntaSend Payment Route -----------------
@app.route("/pay", methods=["POST"])
def pay():
    """
    Expects JSON:
    {
      "email": "customer@example.com",
      "amount": 100,
      "currency": "KES"
    }
    """
    data = request.json
    email = data.get("email")
    amount = data.get("amount")
    currency = data.get("currency", "KES")

    if not email or not amount:
        return jsonify({"error": "email and amount are required"}), 400

    try:
        resp = inta_api.collect.mpesa_stk_push(
            phone_number=email,  # If using phone for M-Pesa
            amount=amount,
            currency=currency
        )
        return jsonify(resp), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/health")
def health():
    return {"status": "ok"}


if __name__ == "__main__":
    app.run(debug=True)
