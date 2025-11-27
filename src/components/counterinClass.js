import { Component } from "react";

class CounterinClass extends Component {

    constructor(){
        super();
        this.state={
            counti:0,
            countd:100
        }
    }
updateD=()=>
    {
        this.setState({
            //countd:'0'
            countd:Number(this.state.countd)-1
        })
    }
    updateI=()=>
    {
        this.setState({
           // counti:'0'
            counti:Number(this.state.counti)+1
        })
    }


    render(){
return <div>
     <button onClick={this.updateI}>updateI</button>
     <button onClick={this.updateD}>updateD</button>
             

               <p> Result:{this.state.counti} {this.state.countd}</p>
</div>

    }
 } 
 export default CounterinClass;