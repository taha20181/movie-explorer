# Use official lightweight Python image
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Run Linter (Build step fails if code is poorly formatted)
RUN flake8 ./app --count --select=E9,F63,F7,F82 --show-source --statistics

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]