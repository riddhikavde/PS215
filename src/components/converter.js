import { Component } from "react";

class Converter extends Component{
    constructor(){
        super();
        this.state = { inr:'',res:''}
    }

    changenum1=(event)=>{
        this.setState({
           inr: event.target.value,
        })
    }



    usd=(event)=>
    {
        this.setState({
            
            res:Number(this.state.inr)/88.70
        })
    }

    sigaDollar=(event)=>
    {
        this.setState({
            
            res:Number(this.state.inr)/67.83
        })
    }

    euro=(event)=>
    {
        this.setState({
            
             res:Number(this.state.inr)/102.32
        })
    }



    render(){
        return (
        <div>
            <label>INR: </label>
            <input type="number" id="inr" onChange={this.changenum1}/>
            <br></br>


            <button class="btn btn-primary btn-lg" onClick={this.euro}>Euro</button> 
            <button onClick={this.usd}>USD</button>
            <button onClick={this.sigaDollar}>Singapore Dollar</button>
             

               <p> Result:{this.state.res}</p>
            </div>
            );
        }
}
export default Converter;