import { useState } from "react"
import { generatePatient, screenPatient } from "../services/api"
import PatientViewer from "../components/PatientViewer"
import EligibilityChart from "../components/EligibilityChart"
import AgentGraph from "../components/AgentGraph"

export default function Screening(){

const [patient,setPatient] = useState(null)
const [result,setResult] = useState(null)

const createPatient = async ()=>{

const p = await generatePatient()
setPatient(p)

}

const screen = async ()=>{

const r = await screenPatient(patient)
setResult(r)

}

return(

<div className="space-y-6">

<button
onClick={createPatient}
className="bg-blue-600 text-white px-4 py-2 rounded"
>

Generate Patient

</button>

<PatientViewer patient={patient}/>

<button
onClick={screen}
className="bg-green-600 text-white px-4 py-2 rounded"
>

Run AI Screening

</button>

{result && (

<div className="space-y-4">

<EligibilityChart
data={result.trials}
/>

<div className="bg-white p-5 rounded-xl shadow">

<h3 className="font-semibold">
AI Reasoning
</h3>

<p className="text-gray-700">
{result.reasoning}
</p>

</div>

</div>

)}

<AgentGraph/>

</div>

)
}