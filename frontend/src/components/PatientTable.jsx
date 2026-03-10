export default function PatientTable({patients}){

return(

<div className="bg-white p-6 rounded-xl shadow">

<h2 className="font-semibold mb-4">

Patients

</h2>

<table className="w-full text-sm">

<thead>

<tr className="text-left">

<th>Name</th>
<th>Age</th>
<th>Disease</th>
<th>Status</th>

</tr>

</thead>

<tbody>

{patients.map(p=>(

<tr key={p.id} className="border-t">

<td>{p.name}</td>
<td>{p.age}</td>
<td>{p.disease}</td>

<td className="text-green-600">

Eligible

</td>

</tr>

))}

</tbody>

</table>

</div>

)
}