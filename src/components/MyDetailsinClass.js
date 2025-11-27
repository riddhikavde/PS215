import { Component } from "react";

class MyDetailsinClass extends Component {

    constructor(){
        super();
        this.state={
            name:riddhi,
            email:"riddhi.kav@gmail.com",
            mobileno:"7020123456",
            course:"0"
        }
    }
seName=()=>
    {
        this.setState({
            name:this.state.name
        })
    }
setEmail=()=>
    {
        this.setState({
           // counti:'0'
            counti:Number(this.state.counti)+1
        })
    }
setMobile=()=>
    {
        this.setState({
           // counti:'0'
            counti:Number(this.state.counti)+1
        })
    }
setCourse=()=>
    {
        this.setState({
           // counti:'0'
            counti:Number(this.state.counti)+1
        })
    }


    render(){
return <div>
     <table border="1">
                <caption>My details</caption>
                <tr>
                    <td>Name </td>
                    <td>{name}</td>
                    
                </tr>
                <tr>
                    <td>Email</td>
                    <td>{email}</td>
                    
                </tr>

                <tr>
                    <td>Mob No</td>
                    <td>{mob}</td>
                    
                </tr>
                <tr>
                    <td>Course</td>
                    <td>{course}</td>
                    
                </tr>
                
        </table>
     <button onClick={this.setCourse}>Display</button>
     
 
</div>

    }
 } 
 export default CounterinClass;