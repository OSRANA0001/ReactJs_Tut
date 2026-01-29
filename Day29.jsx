import { useId } from "react";

function Day29(){
    const userFormDetails = useId('');
    return(
        <div>
          <Day29A/>
          <br/>
          <hr/>
          <br/>
          <Day29A/>
        </div>
    )
}

export default Day29;

function Day29A(){
    const userFormDetails = useId('');
    return(
        <div>
            <h1>Hello there from useID</h1>
            <form action="">
                <label htmlFor={userFormDetails+"UserName"}>Enter UserName</label>
                <input id={userFormDetails+"UserName"} type="text"placeholder="Enter Username" /> 
                <br/><br/>
                <label htmlFor={userFormDetails+"Password"}>Enter Password</label>
                <input id={userFormDetails+"Password"} type="password" placeholder="Enter Password" />
                <br/><br/>
                
                <input id={userFormDetails+"checkbox"}type="checkbox"/>
                <label htmlFor={userFormDetails+"checkbox"}>Terms and conditions</label>
            </form>
        </div>
    )
}


