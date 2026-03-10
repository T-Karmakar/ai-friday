import {
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
 ResponsiveContainer
} from "recharts"

export default function EligibilityChart({data}){

return(

<div className="bg-white p-5 rounded-xl shadow">

<h3 className="font-semibold mb-4">
Trial Match Confidence
</h3>

<ResponsiveContainer width="100%" height={250}>

<BarChart data={data}>
<XAxis dataKey="trial"/>
<YAxis/>
<Tooltip/>

<Bar dataKey="confidence" fill="#2563eb"/>

</BarChart>

</ResponsiveContainer>

</div>
)
}