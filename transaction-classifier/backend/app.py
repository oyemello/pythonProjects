from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from pathlib import Path
from typing import List

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Transaction(BaseModel):
    id: str
    date: str
    merchant: str
    amount: float
    description: str
    category: str = None

CATEGORIES = {
    "Food & Dining": ["starbucks", "whole foods", "uber eats", "restaurant", "cafe", "pizza", "burger"],
    "Gas & Fuel": ["shell", "chevron", "exxon", "bp", "gas station", "fuel"],
    "Entertainment": ["amc", "theater", "cinema", "movie", "spotify", "netflix", "hulu", "disney"],
    "Health & Fitness": ["cvs", "pharmacy", "gym", "fitness", "planet fitness", "health"],
    "Shopping": ["target", "nike", "amazon", "walmart", "store", "mall"],
    "Transportation": ["uber", "lyft", "taxi", "transit", "parking"],
    "Subscriptions": ["spotify", "netflix", "hulu", "subscription", "premium"],
}

def classify_transaction(merchant: str, description: str) -> str:
    combined = f"{merchant} {description}".lower()
    for category, keywords in CATEGORIES.items():
        if any(keyword in combined for keyword in keywords):
            return category
    return "Other"

@app.get("/")
def read_root():
    return {"message": "Transaction Classifier API"}

@app.get("/transactions", response_model=List[Transaction])
def get_transactions():
    json_path = Path(__file__).parent / "sample_transactions.json"
    with open(json_path) as f:
        data = json.load(f)

    transactions = []
    for txn in data:
        category = classify_transaction(txn["merchant"], txn["description"])
        transactions.append(Transaction(
            **txn,
            category=category
        ))
    return transactions

@app.post("/classify", response_model=Transaction)
def classify_single(transaction: Transaction):
    category = classify_transaction(transaction.merchant, transaction.description)
    transaction.category = category
    return transaction
