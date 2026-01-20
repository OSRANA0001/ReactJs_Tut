function Day20A({buttonClicked,deleteOp}){
    let name = "DON" ;
    return(
        <div>
            <br/>
            <br/>
        <button onClick={buttonClicked}>Submit</button>
        <br/> <br/>  
        <button onClick={()=>deleteOp(name)}> delete</button>          
        </div>
    )
}
export default Day20A;