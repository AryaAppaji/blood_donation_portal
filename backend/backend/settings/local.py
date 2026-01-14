from .base import *

import environ, os
from django.core.management.utils import get_random_secret_key
from pathlib import Path

env = environ.Env()
BASE_DIR = Path(__file__).resolve().parent.parent.parent
environ.Env.read_env(os.path.join(BASE_DIR, ".env"))

TIME_ZONE = env.str("TIME_ZONE", "Asia/Kolkata")
SECRET_KEY = env.str("DJANGO_SECRET_KEY", get_random_secret_key())
DEBUG = env.bool("DJANGO_DEBUG", True)

DATABASES = {
    "default": {
        "ENGINE": env("DB_ENGINE", default="django.db.backends.postgresql"),
        "HOST": env("DB_HOST", default="localhost"),
        "PORT": env("DB_PORT", default="5432"),
        "NAME": env("DB_NAME"),
        "USER": env("DB_USER"),
        "PASSWORD": env("DB_PASSWORD"),
    }
}

CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
]
