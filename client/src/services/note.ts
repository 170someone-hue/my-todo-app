import type { Note } from "../types/note"
import axios from "axios"

let API_URL=''

if(import.meta.env.VITE_MODE==="development"){API_URL=import.meta.env.VITE_LOCAL_API_URL}
if(import.meta.env.VITE_MODE==="production"){API_URL=import.meta.env.VITE_API_URL!}


console.log('api url',API_URL)

// export const getNotes= async ():Promise<Note[]>=>{
//     const response= await fetch(`${API_URL}/todos`)
//     //console.log(await response.json())
//     const data=await response.json()
//     return data.todos 
// }

export const getNotes= async ():Promise<Note[]>=>{
    const {data}= await axios.get(`${API_URL}/todos`)
    //console.log(await response.json())
    return data.todos;
}


// export const createNote = async (title: string)=> {
//      await fetch(`${API_URL}/create`, {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({ title }) // 📝 title parameter ရှိပြီ
//     })
// }

export const createNote = async (title: string)=> {
     await axios.post(`${API_URL}/create`,{title})
}



// export const updateNote= async (id:string,title:string)=>{
//     await fetch(`${API_URL}/todo/${id}`,{
//         method:'PUT',
//           headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({ title })
//     })
// }

export const updateNote= async (id:string,title:string)=>{
    await axios.put(`${API_URL}/todos/${id}`,{title})
}

// export const deleteNote= async (id:string)=>{
//     await fetch(`${API_URL}/todo/${id}`,{
//         method:'DELETE',
//     })
// }

export const deleteNote= async (id:string)=>{
    await axios.delete(`${API_URL}/todo/${id}`)
}

