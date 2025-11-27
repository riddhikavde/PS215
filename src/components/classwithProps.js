import { Component } from "react";

class ClasswithProps extends Component
{
    render()
    {
        return <div>
            <h1>Module name is {this.props.name}</h1>
            <h1>My Fav tool is{this.props.tool}</h1>
        </div>
    }
}
export default ClasswithProps;