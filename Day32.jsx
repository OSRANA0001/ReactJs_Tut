import { Fragment, useState } from "react";
import Day32A from "./Day32A";
import { Day32C } from "./Day32C";

function Day32() {
    let [sub,setSubject]=useState('Sanskrit')
  return (
    <div style={{ backgroundColor: "firebrick", padding: "10px" }}>
      <Day32C.Provider value={sub}>

        <select onChange={(event)=>setSubject(event.target.value)}>
            <option value="">Select Subject</option>
            <option value="science">science</option>
            <option value="Sanskrit">Sanskrit</option>
        </select>

        <h2>Context Api</h2>
        <Day32A />
      </Day32C.Provider>
    </div>
  );
}
export default Day32;
