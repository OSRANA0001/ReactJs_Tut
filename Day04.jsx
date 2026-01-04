import { useState } from "react";

// function Day04(){
//     const[val,setVal]=useState("hero")
//     return(
//         <div>
//            <h1>Get Input field value</h1>
          
//            <input type="text" value={val} onChange={(event)=>setVal(event.target.value)}placeholder="Enter UserName"></input>
//             <h2>{val}</h2>
//             <button onClick={()=>setVal("")}>Clear value</button>




//         </div>

//     )
// }

// CONTROLLED COMPONENTS
function Day04(){
    let [name,setName]=useState('');
    let [email,setEmail]=useState('');
    let [password,setPassword]=useState('');
    return(
        <div>
            <form action="" method="get">

            <input type="text" value={name} onChange={(event)=>setName(event.target.value)}  placeholder="Enter name"/>
            <br/>
            <input type="text" value={email} onChange={(event)=>setEmail(event.target.value)} placeholder="Enter email"/>
            <br/>
            <input type="password"value={password} onChange={(event)=>setPassword(event.target.value)}  placeholder="Enter password"/>
            <br/>


            <h2>{name}</h2>
            <h2>{email}</h2>
            <h2>{password}</h2>
            <button onClick={()=>{setName("");setEmail(""),setPassword("")}}>Clear </button>
            </form>
        </div>
    )
}
export default Day04;