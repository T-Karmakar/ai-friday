const API = "http://localhost:8000"

export async function generatePatient(){

const res = await fetch(`${API}/generate-patient`)

return res.json()

}

export async function screenPatient(patient){

const res = await fetch(`${API}/screen-patient`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify(patient)

})

return res.json()

}

export async function getTrials(){

const res = await fetch(`${API}/trials`)

return res.json()

}

/*
const API_URL = "http://localhost:8000"

export const generatePatient = async () => {

  const res = await fetch(`${API_URL}/generate-patient`)

  return res.json()
}

export const screenPatient = async (patient) => {

  const res = await fetch(`${API_URL}/screen-patient`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(patient)
  })

  return res.json()
}
*/