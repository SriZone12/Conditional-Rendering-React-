import { useState } from "react"

export const LogicalorExample = ()=>{
    const [Username, setUsername] = useState ("");
return(
<>
<input type="text" value={Username}  placeholder="Enter Username.."
onChange={(e)=>{setUsername(e.target.value)}}/>
<p>Hello, {Username || 'Guest'} ! </p>
</>
);
}