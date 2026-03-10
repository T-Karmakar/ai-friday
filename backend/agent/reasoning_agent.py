from langchain.chat_models import ChatOpenAI

llm = ChatOpenAI()

def generate_reasoning(patient, trials):

    prompt = f"""
    Patient Data:
    {patient}

    Eligible Trials:
    {trials}

    Explain eligibility reasoning for a clinician.
    """

    response = llm.predict(prompt)

    return response