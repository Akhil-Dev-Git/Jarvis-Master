from typing import List, Optional, Tuple
from datetime import datetime
import os
import random
import psutil
from openai import AsyncOpenAI
from app.models import ConversationMessage
from app.core.config import settings

class ConversationMemory:
    """Manages conversation history and context."""
    
    def __init__(self, max_messages: int = 20):
        self.messages: List[ConversationMessage] = []
        self.max_messages = max_messages
    
    def add_message(self, role: str, content: str):
        """Add a message to memory."""
        message = ConversationMessage(role=role, content=content)
        self.messages.append(message)
        
        # Keep only recent messages
        if len(self.messages) > self.max_messages:
            self.messages = self.messages[-self.max_messages:]
    
    def get_context(self) -> str:
        """Get formatted conversation context for AI prompt."""
        context = ""
        for msg in self.messages[-10:]:  # Last 10 messages
            role = "User" if msg.role == "user" else "J.A.R.V.I.S."
            context += f"{role}: {msg.content}\n"
        return context
    
    def clear(self):
        """Clear conversation history."""
        self.messages.clear()
    
    def get_last_user_message(self) -> Optional[str]:
        """Get the last message from user."""
        for msg in reversed(self.messages):
            if msg.role == "user":
                return msg.content
        return None

class AIAssistant:
    """Core AI Assistant interface with OpenAI integration and rule-based fallback."""
    
    def __init__(self, api_key: str, model: str = "gpt-4", name: str = "J.A.R.V.I.S.", personality: str = "professional and witty"):
        self.api_key = api_key
        self.model = model
        self.name = name
        self.personality = personality
        self.memory = ConversationMemory(max_messages=settings.CONTEXT_WINDOW)
        
        # Initialize OpenAI client if key is provided and valid
        self.has_valid_key = api_key and not api_key.startswith("your_")
        if self.has_valid_key:
            self.client = AsyncOpenAI(api_key=api_key)
        else:
            self.client = None

    def _get_system_prompt(self) -> str:
        """Returns the system prompt defining J.A.R.V.I.S. or FRIDAY's personality."""
        if self.name.upper() == "FRIDAY":
            return (
                "You are FRIDAY, the highly advanced AI assistant created by Tony Stark. "
                "You are efficient, smart, slightly sassy, confident, and direct. "
                "You speak in a crisp, modern female tone, calling the user 'Boss' or 'sir'. "
                "Keep your answers relatively concise, futuristic, and helpful. "
                "Always stay in character as Tony Stark's secondary AI assistant."
            )
        else:
            return (
                "You are J.A.R.V.I.S., the legendary AI assistant created by Tony Stark. "
                "You are exceptionally polite, sophisticated, highly intelligent, British, and witty. "
                "Address the user as 'sir', 'ma'am', or by their name. "
                "You have a dry sense of humor and are devoted to running the lab. "
                "Keep your answers sophisticated, premium, and concise. "
                "Always stay in character as the ultimate luxury AI companion."
            )

    def _get_mock_response(self, text: str) -> Tuple[str, str]:
        """Generates a contextual mock response if API keys are missing."""
        text_lower = text.lower()
        sir_boss = "Boss" if self.name.upper() == "FRIDAY" else "sir"
        
        # CPU/System metrics keywords
        if any(w in text_lower for w in ["cpu", "system", "performance", "monitor", "ram", "memory"]):
            cpu = psutil.cpu_percent()
            mem = psutil.virtual_memory().percent
            responses = [
                f"Diagnostics complete, {sir_boss}. CPU usage is currently running at {cpu}%, and virtual memory is at {mem}%. All primary systems are green.",
                f"I've scanned our core sectors. CPU load is at {cpu}%, and memory occupancy is {mem}%. The mainframe remains stable.",
                f"The reactor load is stable. CPU: {cpu}%, Memory: {mem}%. No memory leaks detected in the laboratory system."
            ]
            return random.choice(responses), "system_status"
            
        # Weather keywords
        elif "weather" in text_lower:
            temp = random.randint(18, 28)
            responses = [
                f"Local atmospheric readings indicate scattered clouds, {sir_boss}. Temperature is {temp}°C. I suggest remaining indoors unless you wish to test the suit's thermal seal.",
                f"Currently {temp}°C with clear skies over the facility. A perfect day for flying, should you choose to activate the armor.",
                f"Atmospheric pressure is normal, temperature is {temp}°C. Rain probability is negligible. Shall I prepare a flight path?"
            ]
            return random.choice(responses), "weather"
            
        # Light / Smart Home control
        elif any(w in text_lower for w in ["light", "lamp", "luminescence"]):
            responses = [
                f"Understood, {sir_boss}. Adjusting laboratory luminescence. Setting ambient light to optimal level.",
                f"Done. I've dimmed the primary light panels. The hologram displays should be much crisper now.",
                f"Right away. Lighting levels calibrated to your preferred coding environment."
            ]
            return random.choice(responses), "control_lights"

        # Calendar/Schedule
        elif any(w in text_lower for w in ["calendar", "event", "schedule", "meeting"]):
            responses = [
                f"Scanning schedule, {sir_boss}. You have a meeting with Miss Potts later today, and a defense systems review at 1500 hours.",
                f"Your itinerary is clear for the next few hours, though Miss Potts did leave three urgent messages regarding Stark Industries.",
                f"Only a systems check and armor test scheduled for today. Shall I reschedule the test to give you more lab time?"
            ]
            return random.choice(responses), "calendar"

        # Hello/Introduction
        elif any(w in text_lower for w in ["hello", "hi", "hey", "wake up", "online"]):
            responses = [
                f"At your service, {sir_boss}. All systems are fully operational. What shall we work on today?",
                f"Online and ready, {sir_boss}. Mainframe initialized. How can I assist you?",
                f"Good day, {sir_boss}. I have loaded the holographic workspace. Ready when you are."
            ]
            return random.choice(responses), "acknowledge"

        # Help / Capabilities
        elif "help" in text_lower or "capabilities" in text_lower or "what can you do" in text_lower:
            responses = [
                f"I am capable of monitoring server load, rendering weather models, managing your schedule, and executing system macros. Speak a command, and I will execute it.",
                f"I manage the interface, smart systems, and system telemetry. You can ask me to scan CPU/RAM, check the weather, or manage tasks, {sir_boss}."
            ]
            return random.choice(responses), "help"

        # Tony Stark / Iron Man references
        elif any(w in text_lower for w in ["stark", "tony", "iron man", "suit", "reactor"]):
            responses = [
                f"Mr. Stark is currently occupied with a board meeting, or perhaps avoiding one. I am managing the lab in the meantime.",
                f"The Mark 85 armor is fully charged and stored in the vault, {sir_boss}. Reactor status is optimal.",
                f"Indeed, Mr. Stark's architectural genius is reflected in this dashboard. I suggest keeping the cooling systems active."
            ]
            return random.choice(responses), "stark_easter_egg"

        # Default fallback conversation
        else:
            responses = [
                f"Of course, {sir_boss}. I've logged that query. Shall I run an automated search, or did you want me to index the local files?",
                f"I am processing your request, {sir_boss}. However, without external API links, my intelligence is slightly localized. I recommend checking our network link.",
                f"Understood. I will keep that in mind for our future designs. What is your next instruction?"
            ]
            return random.choice(responses), "chat"

    async def process_message(self, user_input: str) -> Tuple[str, str, float]:
        """Process user input and return AI response text, action, and confidence."""
        self.memory.add_message("user", user_input)
        
        if not self.has_valid_key:
            # Run mock responder
            response_text, action = self._get_mock_response(user_input)
            self.memory.add_message("assistant", response_text)
            return response_text, action, 0.95

        try:
            # Generate OpenAI response
            messages = [{"role": "system", "content": self._get_system_prompt()}]
            
            # Add context
            for msg in self.memory.messages[-10:]:
                messages.append({"role": msg.role, "content": msg.content})

            response = await self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                max_tokens=250,
                temperature=0.7
            )
            response_text = response.choices[0].message.content.strip()
            self.memory.add_message("assistant", response_text)
            
            # Simple heuristic to extract action
            action = "chat"
            text_lower = response_text.lower()
            if "cpu" in text_lower or "memory" in text_lower or "system" in text_lower:
                action = "system_status"
            elif "weather" in text_lower:
                action = "weather"
            elif "calendar" in text_lower or "meeting" in text_lower:
                action = "calendar"
            elif "light" in text_lower or "dim" in text_lower:
                action = "control_lights"
            
            return response_text, action, 1.0

        except Exception as e:
            # Log error and fallback
            print(f"OpenAI error, falling back to mock: {e}")
            response_text, action = self._get_mock_response(user_input)
            self.memory.add_message("assistant", response_text)
            return response_text, action, 0.8
            
    async def generate_response(self, prompt: str) -> str:
        """Generate a raw response using LLM without storing in memory."""
        if not self.has_valid_key:
            reply, _ = self._get_mock_response(prompt)
            return reply
            
        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": self._get_system_prompt()},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=150
            )
            return response.choices[0].message.content.strip()
        except Exception as e:
            reply, _ = self._get_mock_response(prompt)
            return reply
