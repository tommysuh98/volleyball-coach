import cv2

from backend.workers.celery_app import celery_app


@celery_app.task(name="backend.workers.tasks.ping")
def ping() -> str:
    return "pong"


@celery_app.task(name="backend.workers.tasks.count_frames")
def count_frames(video_path: str) -> int:
    """Sanity-check task: opens a video with OpenCV and returns its frame count.

    Stand-in for the real pipeline (MediaPipe pose extraction + DTW comparison)
    until a reference clip and upload flow exist to feed it.
    """
    capture = cv2.VideoCapture(video_path)
    try:
        return int(capture.get(cv2.CAP_PROP_FRAME_COUNT))
    finally:
        capture.release()
