import { useState } from "react";
import Day25A from "./Day25A";
import Day25B from "./Day25B";

function Day25(){
    const [user,setUser]=useState("");
    return(
        <div>
            <Day25A setUser={setUser} />
            <hr/>
            <Day25B user={user}/>
        </div>
    )
}

export default Day25;