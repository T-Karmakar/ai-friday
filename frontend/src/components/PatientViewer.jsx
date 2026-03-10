export default function PatientViewer({patient}){

if(!patient) return null

return(

<div className="glass p-6 shadow">

<h2 className="text-lg font-semibold mb-4">
Patient Record
</h2>

<div className="grid grid-cols-2 gap-4">

<div>
<b>Name</b>
<p>{patient.name}</p>
</div>

<div>
<b>Age</b>
<p>{patient.age}</p>
</div>

<div>
<b>Disease</b>
<p>{patient.disease}</p>
</div>

<div>
<b>Hemoglobin</b>
<p>{patient.lab_results?.hemoglobin}</p>
</div>

</div>

</div>
)
}