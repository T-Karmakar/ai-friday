import { useState } from "react"
import { generatePatient, screenPatient } from "../services/api"

export default function AgentPanel() {

  const [patient, setPatient] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {

    const p = await generatePatient()

    setPatient(p)
    setResult(null)
  }

  const handleScreen = async () => {

    if (!patient) return

    setLoading(true)

    const res = await screenPatient(patient)

    setResult(res)

    setLoading(false)
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <h2 className="text-lg font-semibold mb-4">
        AI Clinical Trial Screener
      </h2>

      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Generate Synthetic Patient
      </button>

      {patient && (
        <div className="mt-4 text-sm">

          <p><b>Name:</b> {patient.name}</p>
          <p><b>Age:</b> {patient.age}</p>
          <p><b>Disease:</b> {patient.disease}</p>

          <button
            onClick={handleScreen}
            className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
          >
            Screen Eligibility
          </button>

        </div>
      )}

      {loading && <p className="mt-3">AI screening...</p>}

      {result && (

        <div className="mt-4 bg-gray-50 p-3 rounded">

          <h3 className="font-semibold">Result</h3>

          <p>
            <b>Eligible Trials:</b> {result.eligible_trials?.join(", ")}
          </p>

          <p className="mt-2">
            <b>AI Reasoning:</b>
          </p>

          <p className="text-gray-700">
            {result.reasoning}
          </p>

        </div>
      )}

    </div>
  )
}