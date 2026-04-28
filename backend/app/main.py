from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings

app = FastAPI(
    title="SILUETA Backend",
    version="0.0.1",
    description="ML processing backend for SILUETA virtual wardrobe.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "env": settings.app_env}


# Routers (scaffolded; implementations in later weeks)
# from app.routers import body_scanning, clothing_detection, recommendations, avatar
# app.include_router(body_scanning.router, prefix="/api", tags=["body"])
# app.include_router(clothing_detection.router, prefix="/api", tags=["clothing"])
# app.include_router(recommendations.router, prefix="/api", tags=["recommendations"])
# app.include_router(avatar.router, prefix="/api", tags=["avatar"])
