from celery import Celery

from backend.core.config import get_settings

settings = get_settings()

celery_app = Celery(
    "volleyball_coach",
    broker=settings.redis_url,
    backend=settings.redis_url,
    include=["backend.workers.tasks"],
)

celery_app.conf.update(task_serializer="json", result_serializer="json", accept_content=["json"])
