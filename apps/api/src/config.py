from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    database_url: str = "postgresql://doondun:doondun_secret@localhost:5432/doondun_trip"
    jwt_secret: str = "your-super-secret-jwt-key-change-in-production"
    access_token_expires_min: int = 30
    refresh_token_expires_days: int = 7
    llm_provider: str = "openai"
    llm_model: str = "gpt-4-turbo-preview"
    embedding_model: str = "text-embedding-3-small"
    openai_api_key: str = ""
    cors_origins: str = "http://localhost:3000"

    @property
    def cors_origins_list(self) -> List[str]:
        return [origin.strip() for origin in self.cors_origins.split(",")]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()