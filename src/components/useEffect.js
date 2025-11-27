import { useState } from "react";
import { useEffect } from "react";

export const UseEffect =()=>
{
   //const [c1,setC1]=useState(0);
    var _useState=useState(0);
    const c1=_useState[0];
    const setC1 = _useState[1];

    const [count,setCount]=useState(0);

    useEffect(()=>
    {
document.title='you clciked ${c1} times';
    })

    useEffect(()=> {
        console.log("usr effect called\n");
        setCount(()=>c1*2)
    },[c1])

    return (
        <div>


            <h3>React Demo eith usestate and useeffect hook</h3>
            <h2>{count}</h2>
            <button onClick={()=>setC1(c1+1)}>count {c1}</button>
            </div>
    )
}