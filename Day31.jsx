import useDay31 from "./useDay31";

function Day31(){
    const[value,toggleValue]=useDay31(true);
    return(
        <>
         
         <button onClick={toggleValue}>Toogle Heading</button>
         <button onClick={()=>toggleValue(false)}>Disable Heading</button>
         <button onClick={()=>toggleValue(true)}>Enable Heading</button>
         
         {
            value? <p>Welcome to Day31 </p> : null
         }
        
        </>
    )
}

export default Day31;