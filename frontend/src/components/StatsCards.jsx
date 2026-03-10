export default function StatsCards(){

const stats = [

{ title:"Patients Screened", value:342 },

{ title:"Eligible Matches", value:120 },

{ title:"Active Trials", value:12 },

{ title:"AI Accuracy", value:"92%" }

]

return(

<div className="grid grid-cols-4 gap-6">

{stats.map((s,i)=>(

<div key={i} className="bg-white p-6 rounded-xl shadow">

<h3 className="text-gray-500 text-sm">

{s.title}

</h3>

<p className="text-2xl font-bold mt-2">

{s.value}

</p>

</div>

))}

</div>

)
}