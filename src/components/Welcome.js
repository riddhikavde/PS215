import React from "react";

const Welcome=()=>{
    return <div className="welcome">
        <h1>this is Arrow function syntax for functional component</h1>
    </div>
}

const Greet=()=>{
    return React.createElement('div',{className:"d1"},
        React.createElement('h1',null,'this is heading tag'));
}

export{Welcome,Greet};