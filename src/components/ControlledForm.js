import { Component } from "react";
import './controlledform.css';
class ControlledForm extends Component {
    constructor(){
        super();
        this.state={
            username:'',
            address:'',
            proffession:''
        };
    }
    onformSubmit=(event) =>{
        alert(this.state.username+" "
            +this.state.address+" "+
            this.state.proffession);

            event.preventDefault();
    }

    changeState = (event) => {
        this.setState({
            [event.target.name]:event.target.value
        })
    }

    changeUsername=(event)=>
    {
        this.setState({
            username:event.target.value
        })
    }
    render(){
        return(
            <div>
                <form onSubmit={this.onformSubmit}>
                <h1>controlled Form Example</h1>
                <lable>Username:</lable>
                <input type='text' name='username' 
                value={this.state.username}
                onChange={this.changeState}/><br/><br/>

                <lable>Address:</lable>
                <textarea name='address'
                value={this.state.address} onChange={this.changeState}/><br/>

                <select name='proffession' onChange={this.changeState}>
                    <option value={'none'} selected disabled hidden>Select an option</option>
                    <option value={'Teacher'}>Teacher</option>
                     <option value={'Engineer'}>Engineer</option>
                      <option value={'Doctor'}>Doctor</option>
                </select>
                <button type="submit">Submit</button>
                </form>
            </div>
        )
    }
}
export default ControlledForm