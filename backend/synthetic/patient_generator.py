from faker import Faker
import random

fake = Faker()

diseases = [
    "Lung Cancer",
    "Breast Cancer",
    "Diabetes",
    "Alzheimer",
    "Hypertension"
]

def generate_patient():

    return {
        "id": fake.uuid4(),
        "name": fake.name(),
        "age": random.randint(25,80),
        "disease": random.choice(diseases),
        "lab_results": {
            "hemoglobin": round(random.uniform(10,15),2),
            "glucose": random.randint(80,180)
        }
    }