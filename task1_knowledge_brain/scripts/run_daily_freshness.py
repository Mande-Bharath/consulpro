import asyncio
import os

from src.crawler import PoliteCrawler
from src.store import ArticleStore


async def main() -> None:
    store = ArticleStore(os.getenv("TASK1_DB_PATH", "/tmp/task1_knowledge_brain.sqlite"))
    crawler = PoliteCrawler(
        store,
        sitemap_url=os.getenv(
            "TASK1_SITEMAP_URL",
            "https://support.brilliantdirectories.com/support/sitemap.xml",
        ),
        requests_per_second=float(os.getenv("TASK1_CRAWL_RATE", "1")),
        concurrency=int(os.getenv("TASK1_CRAWL_CONCURRENCY", "2")),
    )
    result = await crawler.run()
    print(result.model_dump_json())


if __name__ == "__main__":
    asyncio.run(main())
