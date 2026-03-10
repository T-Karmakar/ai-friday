import { useEffect, useState } from "react"

export default function TrialExplorer(){

const [trials,setTrials] = useState([])

useEffect(()=>{

fetch("http://localhost:8000/trials")
.then(res=>res.json())
.then(data=>setTrials(data))

},[])

return(

<div className="bg-white p-6 rounded-xl shadow">

<h2 className="font-semibold mb-4">
Clinical Trials
</h2>

<table className="w-full text-sm">

<thead>
<tr>
<th>ID</th>
<th>Disease</th>
<th>Age Range</th>
</tr>
</thead>

<tbody>

{trials.map(t=>(
<tr key={t.trial_id}>
<td>{t.trial_id}</td>
<td>{t.disease}</td>
<td>{t.min_age}-{t.max_age}</td>
</tr>
))}

</tbody>

</table>

</div>

)
}