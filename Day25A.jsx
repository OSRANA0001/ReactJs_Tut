

// Adding user
function Day25A({setUser}){
    
    return(
        <div>
            <h1>Adding user</h1>
            <input type="text" placeholder="Enter your Name" onChange={(event)=>setUser(event.target.value)}/>
        </div>
    )
}

export default Day25A;