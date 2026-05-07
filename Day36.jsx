import { useEffect, useState } from "react";


function Day36(){

    const [userData,setUserData]=useState([])


    useEffect(()=>{
        getUserData();
    },[])
    const getUserData=async()=>{
        const url = "http://localhost:3000/users";
        let response = await fetch(url);
        response = response.json()
        setUserData(response);
                // console.log(response)
    }
    return(
        <div>
            <h2>Integrating JSON Server Api and Loader </h2>
            {
                userData.map((user)=>(
                    <ul>
                        <li>{user.name}</li>
                        <li>{user.age}</li>
                        <li>{user.email}</li>
                    </ul>
                ))
            }
        </div>
    )
}

export default Day36;
