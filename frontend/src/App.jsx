import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import Sidebar from "./components/Sidebar"
import Header from "./components/Header"

import Dashboard from "./pages/Dashboard"
import Screening from "./pages/Screening"
import Trials from "./pages/Trials"

export default function App() {

return (

<Router>

<div className="flex h-screen bg-gray-100">

<Sidebar />

<div className="flex-1 flex flex-col">

<Header />

<main className="p-6 overflow-y-auto">

<Routes>

<Route path="/" element={<Dashboard />} />
<Route path="/screening" element={<Screening />} />
<Route path="/trials" element={<Trials />} />

</Routes>

</main>

</div>

</div>

</Router>

)
}