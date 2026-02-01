import { useContext } from "react";
import { Day32C } from "./Day32C";

function Day32B(){
const sub = useContext(Day32C)
    return(
        <div style={{backgroundColor:'Yellow', padding:'10px'}}>
        <h2>Day32B</h2>
        <p>FAVOURITE SUBJECT IS : {Day32C}</p>
        </div>
    )
}
export default Day32B;