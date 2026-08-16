import os
from dotenv import load_dotenv
from pydantic_settings import BaseSettings

load_dotenv()

class Settings(BaseSettings):
    # API Configuration
    API_TITLE: str = "J.A.R.V.I.S. AI Assistant API"
    API_VERSION: str = "1.0.0"
    DEBUG: bool = os.getenv("DEBUG", "True").lower() == "true"
    
    # Server Configuration
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", 8000))
    
    # OpenAI Configuration
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    OPENAI_MODEL: str = os.getenv("OPENAI_MODEL", "gpt-4")
    
    # TTS Configuration (ElevenLabs or Google Cloud)
    TTS_PROVIDER: str = os.getenv("TTS_PROVIDER", "elevenlabs")  # "elevenlabs" or "google"
    ELEVENLABS_API_KEY: str = os.getenv("ELEVENLABS_API_KEY", "")
    ELEVENLABS_VOICE_ID: str = os.getenv("ELEVENLABS_VOICE_ID", "21m00Tcm4TlvDq8ikWAM")
    
    # STT Configuration
    STT_MODEL: str = os.getenv("STT_MODEL", "base")  # tiny, base, small, medium, large
    
    # AI Assistant Configuration
    ASSISTANT_NAME: str = "J.A.R.V.I.S."
    ASSISTANT_PERSONALITY: str = "professional and witty"
    CONTEXT_WINDOW: int = 20  # Number of previous messages to remember
    
    # Feature Flags
    ENABLE_VOICE: bool = True
    ENABLE_WEB_SEARCH: bool = False
    ENABLE_SMART_HOME: bool = True
    ENABLE_SYSTEM_MONITORING: bool = True
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
