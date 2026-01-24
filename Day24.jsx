import { useState } from "react";

function Day24(){
    const [users,setUsers]=useState([]);   // initialize as empty array
    const [user,setUser]=useState("");     // initialize as empty string

    let submit=()=>{
        setUsers([...users,user])          // add new user to array
    }

    const total = users.length;
    const last = users[users.length-1];
    const unique = [...new Set(users)].length;

   return(
    <div>
        <h1>Total user : {total} </h1>
        <h1>last user : {last}</h1>
        <h1>Unique user : {unique}</h1>

        <input 
          onChange={(event)=>setUser(event.target.value)} 
          type="text" 
          placeholder="Add new user" 
        />
        <button onClick={submit}>Add user </button>
        {
        users.map((item,index)=>(
            <h4 key={index}>{item}</h4>
        ))
        }
    </div>
   ) 
}

export default Day24;
