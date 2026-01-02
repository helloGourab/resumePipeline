# core\gemini.py
import os
from typing import Optional
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv

load_dotenv()


class GeminiClient:
    """
    Singleton client for Gemini.
    Lazy-loads the instance on the first call to 'get'.
    """

    _instance: Optional[ChatGoogleGenerativeAI] = None

    @classmethod
    def get(cls) -> ChatGoogleGenerativeAI:
        if cls._instance is None:
            cls._instance = ChatGoogleGenerativeAI(
                model="gemini-2.5-flash",
                temperature=0.3,
                max_retries=2,
                api_key=os.getenv("GOOGLE_API_KEY"),
            )
        return cls._instance


# Usage example:
# from core.gemini import GeminiClient
# llm = GeminiClient.get()
if __name__ == "__main__":
    llm = GeminiClient.get()
    messages = [
        (
            "system",
            "You are a helpful assistant",
        ),
        ("human", "what are llms"),
    ]
    res = llm.invoke(messages)
    print(res.content[0]["text"])
