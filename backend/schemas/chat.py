from pydantic import BaseModel
from typing import Dict, Any, Optional, List

class ChatMessageSchema(BaseModel):
    role: str
    content: str

class ChatRequestSchema(BaseModel):
    message: str
    outfit: Optional[Dict[str, Any]] = None
    chat_history: Optional[List[ChatMessageSchema]] = []

class ChatResponseSchema(BaseModel):
    reply: str
    updated_outfit: Optional[Dict[str, Any]] = None
