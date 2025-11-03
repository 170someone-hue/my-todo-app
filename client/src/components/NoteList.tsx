import React, { useEffect, useState } from 'react'
import { createNote, getNotes,deleteNote, updateNote } from '../services/note';
import type { Note } from '../types/note';


function NoteList() {
    const [notes,setNotes]= useState<Note[]>([]);
    const [msg,setMsg]= useState('');
    const[refresh,setRefresh]=useState(false)
    const[editMode,setEditMode]=useState(false)
    const[editId,setEditId]= useState('')

    const makeRefresh=()=>{
        setRefresh(!refresh)
    }

    useEffect(()=>{
        const fetchNotes=async ()=>{
            try {
                const data=await getNotes();
                setNotes(data);
            } catch (error) {
                throw new Error("Failed to fecch data.")
            }
        }
        fetchNotes();
    },[refresh])

    const submitHandler = async (e: React.FormEvent)=>{
        e.preventDefault(); // not refersh when form submit
        if(msg.trim().length===0){return}

        try {
            if(editMode){
                await updateNote(editId,msg)
                setEditMode(false)
                setEditId('')
            }else{
                await createNote(msg)
            }

            setMsg("")
            makeRefresh()
        } catch (error) {
            throw new Error('Failed to add note err :' + error)
            setMsg('')
        }
    }

    const handleUpdateNote= async (title:string)=>{
        setEditMode(true);
        setMsg(title)
        
        try {
            await updateNote(id,msg);
            setMsg('')
            makeRefresh()
        } catch (error) {
            throw new Error('Fail to update note err: '+ error)
            setMsg('')
        }
    }


    const handleModeChange= (title:string,id:string)=>{
        setEditMode(true)
        setMsg(title)
        setEditId(id)
    }





    const handleDeleteNote= async(id:string)=>{
        try {
            await deleteNote(id);
            makeRefresh();            
        } catch (error) {
            throw new Error("Failed to delete note err: " +error)
        }
    }



  return (
    <div>
        <h2>Note List</h2>
        <ul>
            {
                notes.map((note,index)=>(
                <li key={index}>{note.title}
                <button 
                    type='button' 
                    onClick={()=>handleDeleteNote(note._id)}
                >delete</button>

                <button
                    type='button' 
                    onClick={()=>handleModeChange(note.title,note._id)}
                >edit</button>
                </li>
            ))}
        </ul>
        <form onSubmit={submitHandler}>
            <input 
            type="text" 
            onChange={(e)=>setMsg(e.target.value)} 
            value={msg} 
            placeholder="Enter your note..."
            />
            <button>{editMode? "Update":"Add"}</button>
        </form>
    </div>
  )
}

export default NoteList