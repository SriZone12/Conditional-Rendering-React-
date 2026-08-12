import { useState } from "react"

//Example 1: if/else with variables
export const IfElseExample = ()=>{
const [isLoggedIn, setIsLoggedIn] = useState (false);
// let isLoggedIn=false;


let content;
if(isLoggedIn){
    content = <h1>Welcome Back !</h1>
}
else{
    content = <h1>Please LogIn !</h1>
    }
    return (
        <>
        {content}
        <button onClick={()=>{setIsLoggedIn(!isLoggedIn)}}>{isLoggedIn ? 'LogOut' : 'LogIn'}</button>
        </>
    );
}


