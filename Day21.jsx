import { useRef } from "react";
import Day21A from "./Day21A";


function Day21(){
    let inputField = useRef(null);
    let updateInputField=()=>{
        inputField.current.value = 21;
        inputField.current.focus();
    }
    return(
        <div>
            <h1>Forward Ref </h1>
            <p>WE USE FORWARD REF DIFFERENTLY IN REACT JS VERSION 19 <br/>
                FOR EARLIER VERSION LIKE 18 WE WRITE IT IN ANOTHER WAY
            </p>
            <br/><br/>
            <Day21A ref={inputField}/>
            <button onClick={updateInputField}>Update Input Field</button>
        </div>
    )
}
export default Day21;