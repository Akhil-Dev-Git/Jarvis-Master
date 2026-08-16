from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import List
import json
import logging
from app.core.config import settings
from app.services import AIAssistant

logger = logging.getLogger(__name__)
router = APIRouter()

class ConnectionManager:
    """Manages WebSocket connections for real-time communication."""
    
    def __init__(self):
        self.active_connections: List[WebSocket] = []
    
    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        logger.info(f"WebSocket client connected. Active connections: {len(self.active_connections)}")
    
    async def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
        logger.info(f"WebSocket client disconnected. Active connections: {len(self.active_connections)}")
    
    async def broadcast(self, message: dict):
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception as e:
                logger.error(f"Error broadcasting: {e}")
    
    async def send_personal(self, websocket: WebSocket, message: dict):
        try:
            await websocket.send_json(message)
        except Exception as e:
            logger.error(f"Error sending message to client: {e}")

manager = ConnectionManager()

@router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """Main WebSocket endpoint for real-time communication."""
    await manager.connect(websocket)
    
    # Initialize assistant with settings
    assistant_name = settings.ASSISTANT_NAME
    assistant_personality = settings.ASSISTANT_PERSONALITY
    openai_key = settings.OPENAI_API_KEY
    openai_model = settings.OPENAI_MODEL
    
    assistant = AIAssistant(
        api_key=openai_key,
        model=openai_model,
        name=assistant_name,
        personality=assistant_personality
    )
    
    # Send initialization message
    await manager.send_personal(websocket, {
        "type": "system",
        "message": f"{assistant_name} systems online. Core initialized.",
        "assistant_name": assistant_name
    })

    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)
            msg_type = message.get("type")
            
            if msg_type in ["command", "voice"]:
                text_content = message.get("text") or message.get("command") or ""
                if not text_content:
                    await manager.send_personal(websocket, {
                        "type": "error",
                        "message": "Command cannot be empty."
                    })
                    continue
                
                # Update personality if client requests it
                if "assistant_name" in message:
                    assistant.name = message.get("assistant_name")
                
                # Step 1: Tell frontend we are thinking
                await manager.send_personal(websocket, {
                    "type": "status",
                    "status": "thinking",
                    "message": f"{assistant.name} is calculating..."
                })
                
                # Step 2: Process message with Assistant
                response_text, action, confidence = await assistant.process_message(text_content)
                
                # Step 3: Tell frontend we are sending the response
                await manager.send_personal(websocket, {
                    "type": "response",
                    "text": response_text,
                    "action": action,
                    "confidence": confidence,
                    "assistant_name": assistant.name
                })
                
            elif msg_type == "ping":
                # Keep-alive ping
                await manager.send_personal(websocket, {"type": "pong"})
                
            elif msg_type == "change_personality":
                # Dynamic personality switching (e.g. J.A.R.V.I.S. vs FRIDAY)
                new_name = message.get("name", "J.A.R.V.I.S.")
                assistant.name = new_name
                await manager.send_personal(websocket, {
                    "type": "system",
                    "message": f"Personality switched to {new_name}.",
                    "assistant_name": new_name
                })
                
    except WebSocketDisconnect:
        await manager.disconnect(websocket)
        await manager.broadcast({
            "type": "system",
            "message": "Client connection terminated."
        })
    except Exception as e:
        logger.error(f"Error in websocket loop: {e}")
        await manager.disconnect(websocket)
