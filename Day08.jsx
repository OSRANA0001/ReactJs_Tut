import { useEffect, useState } from "react";

function Day08(){
    const [clock,setClock]=useState(0);
    useEffect(()=>{
        setInterval(() => {
            setClock(new Date().toLocaleTimeString());
        }, 1000);
    },[])
    return(
        <div>
            <h1>Hello Guys {clock}</h1>

        </div>
    )
}

export default  Day08;