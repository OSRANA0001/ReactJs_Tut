import Day20A from "./Day20A";
function Day20(){
    let buttonClicked = () =>{
        alert("Submit Op was clicked");
    }

    let deleteOp = (name)=>{
        alert(`delete Op was clicked ${name}`);
    }
    return (
        <div>
            
            <Day20A buttonClicked={buttonClicked}  deleteOp={deleteOp} />


        </div>
    )
}
export default Day20;