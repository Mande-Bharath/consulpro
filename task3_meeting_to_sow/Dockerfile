FROM python:3.12-slim
WORKDIR /app
COPY pyproject.toml ./
RUN pip install --no-cache-dir fastapi httpx pydantic uvicorn python-docx reportlab pytest ruff mypy
COPY . ./
ENV PYTHONPATH=/app
EXPOSE 8001
CMD ["sh", "-c", "uvicorn src.main:app --host 0.0.0.0 --port ${PORT:-8001}"]
