import ReactFlow from "reactflow"
import "reactflow/dist/style.css"

const nodes = [
{
 id: "1",
 data: { label: "Retriever Agent" },
 position: { x: 0, y: 0 }
},
{
 id: "2",
 data: { label: "Eligibility Agent" },
 position: { x: 200, y: 100 }
},
{
 id: "3",
 data: { label: "Reasoning Agent" },
 position: { x: 400, y: 200 }
}
]

const edges = [
{ id: "e1", source: "1", target: "2" },
{ id: "e2", source: "2", target: "3" }
]

export default function AgentGraph(){

return (
<div className="h-72 bg-white rounded-xl shadow p-4">
<h3 className="font-semibold mb-3">
AI Agent Workflow
</h3>

<ReactFlow nodes={nodes} edges={edges}/>
</div>
)
}