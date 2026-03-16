#from langchain.vectorstores import FAISS
from langchain_community.vectorstores import FAISS
#from langchain.embeddings.openai import OpenAIEmbeddings
from langchain_openai import OpenAIEmbeddings
#from langchain.docstore.document import Document
from langchain_core.documents import Document
import json, os
from rag.trial_loader import create_trial_documents
from pathlib import Path

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
TRIAL_FILE = os.path.join(BASE_DIR, "data", "trials.json")
PROJECT_DIR = Path("/home/tkarmakar/ai-friday")

def load_trials():

    #with open("data/trials.json") as f:
    with open(PROJECT_DIR/"data/trial.json") as f:
        trials = json.load(f)

    docs = []

    for t in trials:
        docs.append(
            Document(
                page_content=t["criteria"],
                metadata=t
            )
        )

    embeddings = OpenAIEmbeddings()

    vectorstore = FAISS.from_documents(
        docs,
        embeddings
    )

    return vectorstore

def build_vector_store():

    docs = create_trial_documents()

    embeddings = OpenAIEmbeddings()

    vectorstore = FAISS.from_documents(
        docs,
        embeddings
    )

    return vectorstore