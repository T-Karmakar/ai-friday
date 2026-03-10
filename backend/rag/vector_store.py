from langchain.vectorstores import FAISS
from langchain.embeddings.openai import OpenAIEmbeddings
from langchain.docstore.document import Document
import json
from rag.trial_loader import create_trial_documents

def load_trials():

    with open("data/trials.json") as f:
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