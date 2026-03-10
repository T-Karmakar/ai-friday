import StatsCards from "../components/StatsCards"
import PatientTable from "../components/PatientTable"

export default function Dashboard(){

const patients=[

{ id:1, name:"Maria Gomez", age:52, disease:"Lung Cancer" },

{ id:2, name:"John Smith", age:60, disease:"Diabetes" },

{ id:3, name:"Alice Brown", age:45, disease:"Breast Cancer" }

]

return(

<div className="space-y-6">

<StatsCards/>

<PatientTable patients={patients}/>

</div>

)
}