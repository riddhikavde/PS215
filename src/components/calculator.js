import { Component } from "react";

class Calculator extends Component{
    constructor(){
        super();
        this.state = { num1:'',num2:'',res:''}
    }

    changenum1=(event)=>{
        this.setState({
           num1: event.target.value,
        })
    }

     changenum2=(event)=>{
        this.setState({
           num2: event.target.value,
        })
    }

    addition=(event)=>
    {
        this.setState({
            
            res:Number(this.state.num1)+Number(this.state.num2)
        })
    }

    substarction=(event)=>
    {
        this.setState({
            res:Number(this.state.num1)-Number(this.state.num2)
        })
    }

    multiplication=(event)=>
    {
        this.setState({
           res:Number(this.state.num1)*Number(this.state.num2)
        })
    }

    division=(event)=>
    {
        this.setState({
           res:Number(this.state.num1)/Number(this.state.num2)
        })
    }

    render(){
        return (
        <div>
            
            <input type="number" id="num1" onChange={this.changenum1}/>
            <h2>num1: {this.state.num1} </h2>

            <input type="text" id="num2" onChange={this.changenum2}/>
            <h2>num2: {this.state.num2} </h2>

            <button onClick={this.addition}>ADD</button>
             <button onClick={this.substarction}>SUB</button>
              <button onClick={this.multiplication}>MUL</button>
               <button onClick={this.division}>DIV</button>

               <p> Result:{this.state.res}</p>
            </div>
            );
        }
}
export default Calculator;