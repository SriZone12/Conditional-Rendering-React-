import { useState } from "react"

export const TernaryExample = () =>{
const [isDay, setisDay] = useState(true);

return(
    <><h1>
        {isDay ? 'Good Morning' : 'Good Afternoon'}
    </h1>
    <button onClick={()=>{setisDay(!isDay)}}>Toggle Time</button>


   
    </>
);




} 