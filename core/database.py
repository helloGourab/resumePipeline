# core\database.py
import os
from pymongo.asynchronous.mongo_client import AsyncMongoClient
from dotenv import load_dotenv

load_dotenv()


class MongoDB:
    client: AsyncMongoClient = None
    db = None

    @classmethod
    async def get_db(cls):
        if cls.client is None:
            uri = os.getenv("MONGO_URI")
            # Create the client
            cls.client = AsyncMongoClient(uri)
            cls.db = cls.client["resumeManager"]
        return cls.db

    @classmethod
    async def close_db(cls):
        if cls.client:
            await cls.client.close()
            cls.client = None
            cls.db = None
