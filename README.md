# Менеджер задач — React + Apollo Client + Strawberry

Практическое задание 2.3. React-приложение получает список задач из Strawberry GraphQL, создаёт задачи и отмечает их выполненными через Apollo Client.

## Состав проекта

- `backend/` — Python API на FastAPI и Strawberry, GraphQL endpoint `/graphql`.
- `frontend/` — React 18 и Apollo Client, запросы и мутации лежат в `src/graphql/`.

## Запуск Python GraphQL-сервера

```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env       # Windows PowerShell: Copy-Item .env.example .env
uvicorn main:app --reload
```

Сервер работает на `http://localhost:8000`; GraphiQL — `http://localhost:8000/graphql`.

## Запуск React-приложения

Во втором терминале:

```bash
cd frontend
npm install
cp .env.example .env      # Windows PowerShell: Copy-Item .env.example .env
npm run dev
```

Откройте `http://localhost:5173`. В `frontend/.env` задаётся адрес GraphQL API через `VITE_GRAPHQL_URL`. В `backend/.env` задаётся разрешённый браузерный origin через `FRONTEND_URL`.

Оба сервера должны работать одновременно. Начальный список содержит три демонстрационные задачи; данные хранятся в памяти и сбрасываются при перезапуске Python-сервера.
