import { Component } from "react";

class MyDetails extends Component
{
    render()
    {
        return <div>
            <table border="1">
                <caption>My details</caption>
                <tr>
                    <td>Name </td>
                    <td>{this.props.name}</td>
                    
                </tr>
                <tr>
                    <td>Course</td>
                    <td>{this.props.course}</td>
                    
                </tr>
                <tr>
                    <td>Date of joining</td>
                    <td>{this.props.doj}</td>
                </tr>
                <tr>
                    <td>Qualification</td>
                    <td>{this.props.QL}</td>
                </tr>
                <tr>
                    <td>Address</td>
                    <td>{this.props.address}</td>
                </tr>
            </table>
        </div>
    }
}
export default MyDetails;