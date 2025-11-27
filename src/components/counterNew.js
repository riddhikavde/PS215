import { useState } from "react";
export const CounterNew = () =>
{
    const[count,setCount] = useState(100)
    const[name,setName] = useState("")

    return <div>
    <h1>Count is {count}</h1>
    <h2>Hello {name}</h2>
    <button onClick={()=>{setCount(count-1);setName("Ram")}}>Click</button>

    </div>
}