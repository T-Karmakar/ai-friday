from langgraph.graph import StateGraph

from agents.retriever_agent import retrieve_trials
from agents.eligibility_agent import check_eligibility
from agents.reasoning_agent import generate_reasoning

from rag.vector_store import load_trials


vectorstore = load_trials()


def retrieve_node(state):

    patient = state["patient"]

    trials = retrieve_trials(
        vectorstore,
        patient
    )

    return {"trials": trials}


def eligibility_node(state):

    patient = state["patient"]
    trials = state["trials"]

    eligible = check_eligibility(
        patient,
        trials
    )

    return {"eligible_trials": eligible}


def reasoning_node(state):

    patient = state["patient"]
    eligible = state["eligible_trials"]

    explanation = generate_reasoning(
        patient,
        eligible
    )

    return {"reasoning": explanation}


builder = StateGraph(dict)

builder.add_node("retrieve", retrieve_node)
builder.add_node("eligibility", eligibility_node)
builder.add_node("reasoning", reasoning_node)

builder.set_entry_point("retrieve")

builder.add_edge("retrieve","eligibility")
builder.add_edge("eligibility","reasoning")

graph = builder.compile()