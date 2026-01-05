import { useState } from "react"; // CHECK BOX

function Day05(){
    let [skills,setSkills]=useState([]);
    let checkHandler =(event)=>{
        if(event.target.checked){
            setSkills([...skills,event.target.value])
        } else{
            setSkills([...skills.filter((item)=>item!=event.target.value)])
        }
    }
    return (
        <div>
            <h1>Select Your skills</h1>
            <input type="checkbox" onChange={checkHandler} id="java" value="Java"/>
            <label htmlFor="java">Java</label>
            <br/>
            <input type="checkbox" onChange={checkHandler} id="frontEnd" value="FrontEnd"/>
            <label htmlFor="frontEnd">Frontend</label>
            <br/>
            <input type="checkbox" onChange={checkHandler} id="dsa" value="DSA"/>
            <label htmlFor="dsa">DSA</label>
            <br/>
            <h1>{skills.toString()}</h1>
        </div>
    )
}

export default Day05;