import { Component } from "react";

class EventDemo extends Component {
    constructor(){
        super();
        this.state={
            companyName:'',
            name:'',
            city:''
        }
    }

    changeCompanyName=(event)=>
    {
        this.setState({
            companyName:event.target.value
        })
    }

    changeName(event){
        this.setState({
            name:event.target.value
        })
    }

    render(){
        return <div>
            <h1>Enter company Name :</h1>
            <input type="text" id="cname" onChange={this.changeCompanyName}/>
            <h2>entered company name: {this.state.companyName} </h2>

            <h1>Enter Name :</h1>
            <input type="text" id="name" onChange={this.changeName.bind(this)}/>
            <h2>entered company name: {this.state.name} </h2>

            <h1>Enter City :</h1>
            <input type="text" id="city" 
            onChange={(event)=>{this.setState({city:event.target.value})}}/>
            <h2>entered company name: {this.state.city} </h2>

        </div>
    }
}
export default EventDemo;