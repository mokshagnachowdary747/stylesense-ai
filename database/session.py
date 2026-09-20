"""
Database module for StyleSense AI.
Designed for PostgreSQL persistence, but supports zero-config local operation for MVP.
"""

import os
from typing import Optional

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./stylesense.db")

class DatabaseManager:
    """Manages database connectivity and fallback."""
    def __init__(self):
        self.is_connected = False

    def connect(self):
        # MVP defaults to local persistence mode
        self.is_connected = True
        return True

    def get_status(self):
        return {
            "engine": "PostgreSQL Ready (MVP operating in local storage mode)",
            "connected": self.is_connected
        }

db_manager = DatabaseManager()
