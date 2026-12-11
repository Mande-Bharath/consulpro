from src.parser import parse_article
from src.store import ArticleStore


def test_store_tracks_added_updated_unchanged(tmp_path):
    store = ArticleStore(str(tmp_path / "brain.sqlite"))
    args = {
        "url": "https://example.com/article",
        "title": "Test article",
        "clean_text": "Setting: enabled",
        "category": "Settings",
        "folder": "Basics",
        "last_modified": "2025-01-01T00:00:00Z",
    }

    assert store.upsert_article(**args) == "added"
    assert store.upsert_article(**args) == "unchanged"

    args["clean_text"] = "Setting: disabled"
    assert store.upsert_article(**args) == "updated"


def test_sitemap_last_modified_marks_article_updated(tmp_path):
    store = ArticleStore(str(tmp_path / "brain.sqlite"))
    args = {
        "url": "https://example.com/article",
        "title": "Test article",
        "clean_text": "Setting: enabled",
        "category": "Settings",
        "folder": "Basics",
        "last_modified": "2025-01-01T00:00:00Z",
        "sitemap_last_modified": "2025-01-01T00:00:00Z",
    }

    assert store.upsert_article(**args) == "added"
    assert store.upsert_article(**args) == "unchanged"

    args["sitemap_last_modified"] = "2025-01-02T00:00:00Z"
    assert store.upsert_article(**args) == "updated"


def test_tombstones_removed_articles(tmp_path):
    store = ArticleStore(str(tmp_path / "brain.sqlite"))
    store.upsert_article(
        url="https://example.com/keep",
        title="Keep",
        clean_text="Keep this",
        category=None,
        folder=None,
        last_modified=None,
    )
    store.upsert_article(
        url="https://example.com/remove",
        title="Remove",
        clean_text="Remove this",
        category=None,
        folder=None,
        last_modified=None,
    )

    assert store.tombstone_missing({"https://example.com/keep"}) == 1
    removed = store.connection().execute(
        "SELECT tombstone FROM articles WHERE url = ?",
        ("https://example.com/remove",),
    ).fetchone()
    assert removed is not None and removed["tombstone"] == 1


def test_removed_article_chunks_and_images_are_purged(tmp_path):
    store = ArticleStore(str(tmp_path / "brain.sqlite"))
    store.upsert_article(
        url="https://example.com/remove",
        title="Remove",
        clean_text="Remove this",
        category=None,
        folder=None,
        last_modified=None,
    )
    article_id = store.get_article_id("https://example.com/remove")
    store.replace_chunks(article_id, [("Remove this", [1.0, 0.0])])
    store.cache_image_description(
        article_id=article_id,
        source_url="https://example.com/remove.png",
        image_hash="remove-hash",
        position=1,
        description="Removed screenshot",
    )

    assert store.tombstone_missing(set()) == 1

    with store.connection() as connection:
        chunk_count = connection.execute(
            "SELECT COUNT(*) AS count FROM chunks WHERE article_id=?", (article_id,)
        ).fetchone()["count"]
        image_count = connection.execute(
            "SELECT COUNT(*) AS count FROM images WHERE article_id=?", (article_id,)
        ).fetchone()["count"]

    assert chunk_count == 0
    assert image_count == 0


def test_crawl_checkpoint_tracks_run_and_error(tmp_path):
    store = ArticleStore(str(tmp_path / "brain.sqlite"))
    run_id = store.start_freshness_run()

    store.set_checkpoint("https://example.com/failed", "failed", 3, "timeout", run_id)

    with store.connection() as connection:
        row = connection.execute(
            "SELECT run_id, status, attempts, last_error FROM crawl_checkpoint WHERE url=?",
            ("https://example.com/failed",),
        ).fetchone()

    assert row is not None
    assert dict(row) == {
        "run_id": run_id,
        "status": "failed",
        "attempts": 3,
        "last_error": "timeout",
    }


def test_parser_clean_text_and_breadcrumbs():
    html = """
    <html>
      <head><title>Page title</title><meta property='article:modified_time' content='2025-01-02T10:30:00Z'></head>
      <body>
        <nav aria-label='Breadcrumb'><a>Docs</a><a>Settings</a><a>Basics</a></nav>
        <main><h1>Enable widgets</h1><p>Choose <b>Enabled</b> from the menu.</p></main>
        <script>alert('noise')</script>
      </body>
    </html>
    """

    title, category, folder, text, modified = parse_article(html, "https://example.com/widget")

    assert title == "Enable widgets"
    assert category == "Settings"
    assert folder == "Basics"
    assert "Choose Enabled" in text
    assert "alert" not in text
    assert modified == "2025-01-02T10:30:00Z"
