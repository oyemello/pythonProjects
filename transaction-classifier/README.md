# Transaction Classifier

A Python + React project for Weekend 1 of the Learning Plan.

## Project Overview

Reads mock transactions from JSON and automatically classifies them by category (Food & Dining, Gas & Fuel, Entertainment, etc.).

## Setup

### Backend (Python)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app:app --reload
```

Backend runs on `http://localhost:8000`

### Frontend (React + Shadcn)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Python Concepts Covered

- **Variables & data types** - Transaction dictionaries
- **Strings & f-strings** - Merchant names and descriptions
- **Conditionals (if/elif/else)** - Category matching logic
- **For loops** - Iterating through transactions
- **Dictionaries** - Category mapping and transaction data
- **Basic input/output** - JSON file reading and API responses
- **Functions** - `classify_transaction()` function

## How It Works

1. Sample transactions are stored in `backend/sample_transactions.json`
2. Python FastAPI backend exposes `/transactions` endpoint
3. Backend uses keyword matching to classify each transaction
4. React frontend fetches and displays classified transactions with color-coded categories

## API Endpoints

- `GET /` - Health check
- `GET /transactions` - Get all transactions with classifications
- `POST /classify` - Classify a single transaction
