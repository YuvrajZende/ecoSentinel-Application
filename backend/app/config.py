from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "EcoSentinel AI"
    jwt_issuer: str = "ecosentinel"
    jwt_audience: str = "ecosentinel-mobile"
    jwt_secret: str = "replace-in-env"
    openai_api_key: str | None = None
    servicenow_base_url: str | None = None
    servicenow_username: str | None = None
    servicenow_password: str | None = None
    supabase_url: str | None = None
    supabase_service_key: str | None = None
    supabase_bucket: str = "incident-evidence"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
