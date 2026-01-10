import { useEffect, useState } from "react";

function Day10(){

    useEffect(()=>{
    sideEffect();
    },[])

    function sideEffect(){
        console.log("Side effect is called");
    }
    

    let [counter,setCounter]=useState(0)
    return(
        <div>
            <h1>Hooks in ReactJs </h1>
            <button onClick={()=>setCounter(counter+1)}>Counter {counter}</button>
        </div>
    )
}
export default Day10;