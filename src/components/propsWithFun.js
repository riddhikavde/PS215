const PropsWithFun=(props)=>
{
    
   let number = props.num;
   var res = " ";
    if(number%2 === 0){
        res = "Num is even";
    }else{
       res = "Num is odd";
    }
    
    return <div>
        <h1>My name is {props.name}</h1>
        <h2>State name is {props.state}</h2>
        <h3>My Education is {props.edu}</h3>
        <h4>{props.num} {res}</h4>
    </div>
}

const PrintName=()=>
{
    return <h1>My name is Riddhi</h1>
}

export{PropsWithFun,PrintName}