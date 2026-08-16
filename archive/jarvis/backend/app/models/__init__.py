from typing import Optional
from pydantic import BaseModel
from datetime import datetime

class ConversationMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str
    timestamp: datetime = None
    
    def __init__(self, **data):
        if data.get('timestamp') is None:
            data['timestamp'] = datetime.now()
        super().__init__(**data)

class VoiceInput(BaseModel):
    audio_data: bytes
    format: str = "wav"

class VoiceOutput(BaseModel):
    text: str
    audio_data: bytes
    format: str = "wav"

class AIResponse(BaseModel):
    message: str
    confidence: float = 1.0
    action: Optional[str] = None
    data: Optional[dict] = None

class SystemStatus(BaseModel):
    cpu_percent: float
    memory_percent: float
    memory_total: float
    memory_used: float
    network_up: float
    network_down: float
    timestamp: datetime = datetime.now()

class CommandRequest(BaseModel):
    command: str
    parameters: Optional[dict] = None
    context: Optional[str] = None
