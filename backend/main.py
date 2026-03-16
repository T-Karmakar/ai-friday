from fastapi import FastAPI

from synthetic.patient_generator import generate_patient
#from graph.langgraph_flow import graph
from graph.langgraph_flow import graph

app = FastAPI()

@app.get("/")
def home():

    return {"message":"Clinical Trial AI Agent Running"}


@app.get("/generate-patient")
def create_patient():

    return generate_patient()


@app.post("/screen-patient")
def screen_patient(patient: dict):

    result = graph.invoke({
        "patient": patient
    })

    return result