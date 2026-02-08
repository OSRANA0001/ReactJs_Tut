import { useState } from "react";

function Day37(){
    const [ename,setNameE]=useState(); 
        const [name,setName]=useState("");

        const [namePassword,setNamePassword]=useState("");


    const handleFunction=(event)=>{
        console.log(event.target.value);
        if(event.target.value.length>5){
            setNameE("Only 5 character allowed")
        } else{
            setNameE('')
        }
    }

    const handleFunctionPassword=(event)=>{
        let regex = /^[A-Z0-9]+$/i
        console.log(event.target.value);
        if (regex.test(event.target.value)){
            setNamePassword('')
            
        } else{
            setNamePassword("No special character allowed")
           
        }
    }


    return(
        <div>

            <h2>
                Hello there welcome to day 37
            </h2>
            <input type="text" onChange={handleFunction} placeholder="Enter text"/> 
            <span>{ename && ename}</span>
            <br/>
            <input onChange={handleFunctionPassword} type="text" placeholder="Enter Password"/>
            <span>{namePassword && namePassword}</span>
            <br/>
            <button disabled={ename || namePassword}> Login</button>
        </div>
    )
}

export default Day37; 