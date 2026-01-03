// function Day03({userDetails}){ 
//     return(
//         <div>
//             <hr/>
//             <h1>The name is : {userDetails.name}</h1>
//             <h2>The age is : {userDetails.age}</h2>
//             <h3>Email is : {userDetails.email}</h3>
//         </div>
//     )
// } via obj

// function Day03({collageNames}){
//     return(
//         <div>
//             <hr/>
//             <h1>The clg name is : {collageNames}</h1>
//         </div>
//     )
// } via arr

function Day03({children,color="green"}){ //default props
    return(
        <div style={{color:color, border:"5px solid black"}}>  STYLING
            {children}
        </div>
    )
}
export default Day03;