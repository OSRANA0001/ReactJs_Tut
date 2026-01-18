 import { useRef } from "react";
function Day18(){
    const userRef = useRef(null);
    let userRefFunc = () =>{
        console.log(userRef);
        userRef.current.focus();
        userRef.current.style.color="red";
        
        
    }
    return(
        <div>
            <h1>useRef</h1>
            <input ref={userRef} type="text" placeholder="Enter Username"></input>
            <button onClick={userRefFunc}>Focus on Input Field</button>

        </div>
    )
}
export default Day18;