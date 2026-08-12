import { useState } from "react";

export const Notification1 = ()=>{
    const [hasNotification, setNotification] = useState(true);

    const [count] = useState(3);
    return(
<>
<h1>Notification</h1>
{hasNotification && <span>You have {count} messeges unread!</span>}
<button onClick={()=> setNotification(!hasNotification)}>Toggle Notification</button>

</>
    );
}