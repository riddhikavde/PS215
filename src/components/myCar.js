import { Component } from "react";
class MyCar extends Component
{
    constructor()
    {
        super();
        this.state={car:'TATA',color:"blue"}
    }
    changeColor=()=>{
        this.setState({
            car:"Honda",
            color:"Red"
        })
    }
    render()
    {
        return <div>
            <h2>My car is {this.state.car}</h2>
            <h2>It's color is {this.state.color}</h2>
            <button onClick={this.changeColor}>Change Color</button>
        </div>
    }

}
export default MyCar;