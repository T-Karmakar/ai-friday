def retrieve_trials(vectorstore, patient):

    disease = patient["disease"]

    results = vectorstore.similarity_search(
        disease,
        k=3
    )

    return results