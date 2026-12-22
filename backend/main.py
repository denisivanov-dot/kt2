import os

import strawberry
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from strawberry.fastapi import GraphQLRouter

load_dotenv()


@strawberry.type
class Category:
    name: str
    color: str


@strawberry.type
class Task:
    id: int
    title: str
    description: str
    is_completed: bool
    category: Category


_tasks: list[Task] = [
    Task(
        id=1,
        title="Подготовить отчёт",
        description="Квартальный отчёт по проекту",
        is_completed=False,
        category=Category(name="Работа", color="blue"),
    ),
    Task(
        id=2,
        title="Позвонить клиенту",
        description="Обсудить сроки проекта",
        is_completed=False,
        category=Category(name="Работа", color="purple"),
    ),
    Task(
        id=3,
        title="Купить продукты",
        description="Молоко и хлеб",
        is_completed=True,
        category=Category(name="Личное", color="green"),
    ),
]
_next_id = 4


@strawberry.type
class Query:
    @strawberry.field
    def all_tasks(self) -> list[Task]:
        return list(_tasks)


@strawberry.type
class Mutation:
    @strawberry.mutation
    def create_task(self, title: str) -> Task:
        global _next_id
        clean_title = title.strip()
        if len(clean_title) < 3:
            raise ValueError("Название задачи должно содержать не менее 3 символов")
        task = Task(
            id=_next_id,
            title=clean_title,
            description="Новая задача",
            is_completed=False,
            category=Category(name="Работа", color="blue"),
        )
        _tasks.append(task)
        _next_id += 1
        return task

    @strawberry.mutation
    def complete_task(self, task_id: int) -> Task:
        for task in _tasks:
            if task.id == task_id:
                task.is_completed = True
                return task
        raise ValueError(f"Задача с ID {task_id} не найдена")


schema = strawberry.Schema(query=Query, mutation=Mutation)
graphql_router = GraphQLRouter(schema, graphql_ide="graphiql")

app = FastAPI(title="Task Manager GraphQL API", description="Strawberry GraphQL API для React и Apollo Client")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_URL", "http://localhost:5173")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(graphql_router, prefix="/graphql")


@app.get("/", tags=["health"])
def health() -> dict[str, str]:
    return {"message": "Task Manager GraphQL API is running", "graphql": "/graphql"}
