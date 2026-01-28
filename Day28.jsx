import { useActionState } from "react";

// USE ACTION STATE HOOK 
function Day28(){

    const handleSubmit=async(previousData,formData)=>{
        let name = formData.get('name');
        let password = formData.get('password')
        
        await new Promise(res=>setTimeout(res,2000))
        //console.log("Handle submit called",name,password);

        if(name && password){
            return{message : 'Data submitted'}
        }
        else {
            return {error : 'Failed to submit Ache se kaar bhaii'}
        }
    }

    const [data,action,pending]=useActionState(handleSubmit,undefined)
    console.log(data);

    return(
        <div>
            <h1>Use Action State Hook </h1>
            <form action={action}>
                <input type="text" placeholder="Enter Username" name="name"/>
                <br/> <br/>
                <input type="password" placeholder ="Enter Password" name="password"/>
                <br/> <br/>

                <button disabled={pending}>Submit</button>
            </form>
        </div>
    )
}

export default Day28;