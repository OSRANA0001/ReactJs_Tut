import { Fragment } from "react";

function Day30(){
    return( // replacing div with fragments so that we can save more space
        <Fragment> 
            <h1>Fragments in React js - THIS IS ONE WAY </h1>
            <Data/>
        </Fragment>
    )
}

function Data (){
    return( // no need to import things can be done by this following brackets ??
        <> 
        <h2>THIS IS ANOTHER WAY </h2>
        </>
    )
}
export default Day30;