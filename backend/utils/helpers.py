from typing import Dict, Any

def format_currency_inr(amount: int) -> str:
    return f"₹{amount:,.0f}"

def sanitize_text(text: str) -> str:
    return text.strip()
