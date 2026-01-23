import { useState, useTransition } from "react";

function Day23(){
    //const [pending,setPending]=useState(false);
    const [pending,startTransition]=useTransition()
    const handleButton=async()=>{
      //  setPending(true)
      startTransition(async()=>{
        await new Promise (res=>setTimeout(res,2000))
      })

        //setPending(false)
    }
    return(
        <div>
            <h1>Yo exams are over now </h1>
            <button disabled={pending} onClick={handleButton}>Click</button>
        </div>
    )
}

export default Day23;