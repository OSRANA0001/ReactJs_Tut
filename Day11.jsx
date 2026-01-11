import { useEffect, useState } from "react";

function Day11(){

    let [count,setCounter]=useState(0);
    let [data,setData]=useState(0);
    let [toggle,setToggle]=useState(true);
    
    let errorHandling=()=>{
        console.log("Yeah boiii handling well");
    };
    
    useEffect(()=>{
        errorHandling();
    },[])

    let anothererrorHandling=()=>{
        console.log("Yeah boiii another data handling well");
    };
    useEffect(()=>{
        anothererrorHandling();
    },[data])

    let togglefun=()=>{
        console.log("Toggle functioned was called when toggled");
    }
    useEffect(()=>{
        togglefun();
    },[toggle])
    




    return(
        <div>
            {toggle?<h1>Trying.com</h1>:null}
            <button onClick={()=>setCounter(count+1)}>Counter {count} </button>
            <button onClick={()=>setData(data+1)}>Data {data} </button>
            <button onClick={()=>setToggle(!toggle)}>Toogle {toggle}</button>
            
        </div>
    )
}
export default Day11;