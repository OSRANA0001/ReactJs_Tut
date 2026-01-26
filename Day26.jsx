import { useState } from "react";

function Day26(){
 const [data,setData]=useState({
    name : "Tiger",
    address : {
        city : "Leo",
        country : "Brazil"
    }
 });

 const nameHandler = (val)=>{
    data.name = val 
    setData({...data})
 }

const cityHandler=(value )=>{
    data.address.city = value
    setData({...data})
}
return(
    <div>
        <h2>Updating objects in State</h2>
        <input type="text"  placeholder="Update Name" 
        onChange={(event)=>nameHandler(event.target.value)} />
        <h2>NAME : {data.name}</h2>

        <input type="text"  placeholder="Update City" 
        onChange={(event)=>cityHandler(event.target.value)} />
   
        <h3>CITY : {data.address.city}</h3>
    </div>
)
}
export default Day26;