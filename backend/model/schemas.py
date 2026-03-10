from pydantic import BaseModel, Field
from typing import List, Optional


class LabResults(BaseModel):
    hemoglobin: Optional[float] = None
    glucose: Optional[int] = None


class Patient(BaseModel):
    id: str
    name: str
    age: int
    disease: str
    lab_results: Optional[LabResults]


class TrialCriteria(BaseModel):
    trial_id: str
    disease: str
    min_age: int
    max_age: int
    criteria: str


class EligibilityResult(BaseModel):
    patient_id: str
    eligible_trials: List[str]
    reasoning: Optional[str] = None
    confidence: Optional[float] = None


class PatientResponse(BaseModel):
    patient: Patient


class ScreeningResponse(BaseModel):
    result: EligibilityResult