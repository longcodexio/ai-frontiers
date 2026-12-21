#!/usr/bin/env python3
"""
Run arXiv Crawler - Fixed Version
arXiv クローラーを実行する
"""
import sys
import asyncio
import os
from pathlib import Path

# Add paths
base_dir = Path(__file__).parent.parent
crawler_dir = base_dir / "crawler"
api_dir = base_dir / "api"
sys.path.insert(0, str(crawler_dir))
sys.path.insert(0, str(api_dir))

# Set PYTHONPATH
os.environ['PYTHONPATH'] = f"{crawler_dir}:{api_dir}"

from loguru import logger

# Import directly
import importlib.util

# Load arxiv service
spec = importlib.util.spec_from_file_location(
    "arxiv_service",
    crawler_dir / "services" / "arxiv_service.py"
)
arxiv_module = importlib.util.module_from_spec(spec)
sys.modules['arxiv_service'] = arxiv_module
spec.loader.exec_module(arxiv_module)

# Load database service
spec = importlib.util.spec_from_file_location(
    "database_service",
    crawler_dir / "services" / "database_service.py"
)
db_module = importlib.util.module_from_spec(spec)
sys.modules['database_service'] = db_module
spec.loader.exec_module(db_module)

ArxivService = arxiv_module.ArxivService
DatabaseService = db_module.DatabaseService


async def main():
    """Main crawler function"""
    logger.info("=" * 60)
    logger.info("🚀 Starting arXiv crawler")
    logger.info("=" * 60)

    arxiv = ArxivService()
    db = DatabaseService()

    # Fetch recent papers
    logger.info("\n📡 Fetching AI papers from arXiv for the last 7 days...")
    logger.info("   Category: cs.AI, cs.LG, cs.CL, cs.CV")
    logger.info("   Maximum: 100 papers")

    try:
        papers = await arxiv.fetch_recent_papers(days=7, max_results=100)
        logger.info(f"\n✅ Fetched {len(papers)} papers")

        if papers:
            # Show first few papers
            logger.info("\n📄 First 5 papers:")
            for i, paper in enumerate(papers[:5], 1):
                logger.info(f"   {i}. {paper['title'][:60]}...")

            # Save to database
            logger.info(f"\n💾 Saving to database...")
            saved = await db.save_contents(papers)
            logger.success(f"✅ Successfully saved {saved} papers to the database")
        else:
            logger.warning("⚠️ No papers fetched")

        return len(papers) if papers else 0

    except Exception as e:
        logger.error(f"❌ Crawler failed: {e}")
        logger.info("\n" + "=" * 60)
        logger.info("Possible solutions:")
        logger.info("1. Check your network connection and access to export.arxiv.org")
        logger.info("2. A proxy may be required in mainland China")
        logger.info("3. Try deploying to a cloud server (such as AWS, GCP, or Vercel)")
        logger.info("=" * 60)
        return 0


if __name__ == "__main__":
    asyncio.run(main())
