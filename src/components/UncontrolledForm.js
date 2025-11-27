import { Component } from "react"
import React from "react"

class UncontrolledForm extends Component{
    constructor(){
        super();
        this.updateSubmit = this.updateSubmit.bind(this);
        this.input1=React.createRef();
        this.input2=React.createRef();
    }

    updateSubmit(event){
        alert('username is '+this.input1.current.value+"Company name is "+this.input2.current.value);
    }




render(){
    return (<div>
        <form onSubmit={this.updateSubmit}>
            <h1>Uncontrolled Form Example</h1>
            <label>Usename:
                <input type ="text" ref={this.input1}/>
                </label>
                <label><br/><br/>
                CompanyName:
                <input type="text" ref={this.input2}/>
            </label><br/><br/>
            <button type="submit">Submit</button>
        </form>
    </div>)
}
}
export default UncontrolledForm