import { Link } from "react-router-dom"

export default function Sidebar(){

return(

<div className="w-64 bg-blue-900 text-white flex flex-col">

<div className="p-6 text-xl font-bold">

AI Trial Matcher

</div>

<nav className="flex flex-col gap-4 px-6">

<Link to="/" className="hover:text-blue-300">
Dashboard
</Link>

<Link to="/screening" className="hover:text-blue-300">
Patient Screening
</Link>

<Link to="/trials" className="hover:text-blue-300">
Clinical Trials
</Link>

</nav>

</div>

)
}