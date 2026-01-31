import { useState } from "react"

const useDay31=(defaultVal)=>{
    const [value,setValue]=useState(defaultVal);
    function toggleValue(val){
        if(typeof val!= 'boolean'){
            setValue(!value)
        }else{
            setValue(val)
        }
    }
    return[value,toggleValue]


}

export default useDay31;