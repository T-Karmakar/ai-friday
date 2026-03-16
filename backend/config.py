import os
from dotenv import load_dotenv

load_dotenv()

# API Keys
#OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")


# LLM Settings
LLM_MODEL = "gpt-4o-mini"
TEMPERATURE = 0.2

# Vector DB
VECTOR_DB_PATH = "vector_db"

# Data paths
TRIAL_DATA_PATH = "data/trials.json"

# Retrieval
TOP_K_TRIALS = 3

# App settings
APP_NAME = "Clinical Trial Eligibility AI Agent"
APP_VERSION = "1.0.0"