import { useState } from "react";
export const Message = () =>
{
   
    const[name,setMessage] = useState("Good Morning")

    return <div>
    
    <h2>{name}</h2>
    <button onClick={()=>{setMessage("Have a nice day ahead")}}>Click</button>

    </div>
}