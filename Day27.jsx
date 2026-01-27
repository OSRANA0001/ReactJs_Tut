import { useState } from "react";

function Day27(){
    const [name,setName]=useState(['Ram','Chandra','Maharana Amarsinhji ']);
    const handleLastName=(data)=>{
        name[name.length-1]=data;
        setName([...name])
        

    }

    return(
        <div>
            <h2>Updating name in array </h2>
            <input type="text" placeholder="Update last name"
            onChange={(e)=>handleLastName(e.target.value)} />
            {
                name.map((item,index)=>(
                    <h2 key={index}>{item}</h2>
                    
                ))
            
            }
        </div>
        
    )
    
}

export default Day27;
