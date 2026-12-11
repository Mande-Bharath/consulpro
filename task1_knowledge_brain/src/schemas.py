from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class CrawlRequest(BaseModel):
    force: bool = False


class CrawlResult(BaseModel):
    run_id: int
    status: Literal["completed", "partial", "blocked", "failed"]
    added: int = 0
    updated: int = 0
    removed: int = 0
    failed: int = 0
    unchanged: int = 0
    blocked: int = 0


class SearchRequest(BaseModel):
    query: str = Field(min_length=1, max_length=2000)
    limit: int = Field(default=5, ge=1, le=20)


class AskRequest(SearchRequest):
    pass


class ExpertAnswerRequest(BaseModel):
    answer: str = Field(min_length=1, max_length=10000)
    author: str = Field(min_length=1, max_length=200)


class FeedbackRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)
    rating: Literal[-1, 0, 1]
    comment: str | None = Field(default=None, max_length=5000)


class Article(BaseModel):
    id: int
    url: str
    title: str
    category: str | None
    folder: str | None
    content_hash: str
    last_modified: datetime | None
    fetched_at: datetime
    tombstoned: bool = False
