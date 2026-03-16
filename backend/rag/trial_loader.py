import json
#from langchain.docstore.document import Document
from langchain_core.documents import Document
from config import TRIAL_DATA_PATH


def load_trial_json():

    with open(TRIAL_DATA_PATH, "r") as f:
        trials = json.load(f)

    return trials


def create_trial_documents():

    trials = load_trial_json()

    docs = []

    for trial in trials:

        text = f"""
        Trial ID: {trial['trial_id']}
        Disease: {trial['disease']}
        Age Range: {trial['min_age']} - {trial['max_age']}

        Criteria:
        {trial['criteria']}
        """

        doc = Document(
            page_content=text,
            metadata={
                "trial_id": trial["trial_id"],
                "disease": trial["disease"],
                "min_age": trial["min_age"],
                "max_age": trial["max_age"],
            },
        )

        docs.append(doc)

    return docs