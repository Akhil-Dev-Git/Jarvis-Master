from fastapi import APIRouter, HTTPException
from app.models import AIResponse, CommandRequest, SystemStatus
from datetime import datetime
import psutil

router = APIRouter()

@router.post("/chat")
async def chat(request: CommandRequest) -> AIResponse:
    """Process text chat command."""
    if not request.command:
        raise HTTPException(status_code=400, detail="Command cannot be empty")
    
    return AIResponse(
        message="Chat endpoint initialized",
        confidence=1.0,
        action="acknowledge"
    )

@router.get("/status")
async def get_system_status() -> SystemStatus:
    """Get current system status."""
    try:
        cpu_percent = psutil.cpu_percent(interval=None)
        virtual_mem = psutil.virtual_memory()
        memory_percent = virtual_mem.percent
        memory_total = virtual_mem.total / (1024 * 1024 * 1024)
        memory_used = virtual_mem.used / (1024 * 1024 * 1024)
        
        net_io = psutil.net_io_counters()
        network_up = net_io.bytes_sent / (1024 * 1024)  # MB
        network_down = net_io.bytes_recv / (1024 * 1024)  # MB
        
        return SystemStatus(
            cpu_percent=cpu_percent,
            memory_percent=memory_percent,
            memory_total=memory_total,
            memory_used=memory_used,
            network_up=network_up,
            network_down=network_down,
            timestamp=datetime.now()
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "service": "J.A.R.V.I.S. API",
        "timestamp": datetime.now().isoformat()
    }
