# utils\loaders.py
import asyncio
from functools import partial
from concurrent.futures import ThreadPoolExecutor
from langchain_community.document_loaders import PyPDFLoader
import os

executor = ThreadPoolExecutor()


async def load_pdf_content_async(file_path: str) -> str:
    loop = asyncio.get_running_loop()

    # We create a pre-configured version of the loader's load method
    loader = PyPDFLoader(
        file_path, mode="single", pages_delimiter="\n-------END OF PAGE-------\n"
    )

    # Offload the blocking 'load' call
    docs = await loop.run_in_executor(executor, loader.load)

    return docs[0].page_content if docs else ""


if __name__ == "__main__":

    async def main():
        file_path = os.path.join("sample", "sample.pdf")
        content = await load_pdf_content_async(file_path)
        print(content)

    asyncio.run(main())
