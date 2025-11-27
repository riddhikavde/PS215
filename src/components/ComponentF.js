import { AddressContext,UserContext } from "../App";
import { useContext } from "react";
import React from "react"
export const ComponentF = ()=>{
    const user = useContext(UserContext);
    const address = useContext(AddressContext);

    return (
        <div>
<h4>UseContextF Component</h4>
<h6>UserName is {user}</h6>
<h6>User Address is {address}</h6>
<hr/>
<UserContext.Consumer>
    {(user)=> {
        return (
            <AddressContext.Consumer>
                {(address) => {
                    return (
                        <div>
                            <h4>Using Consumer Component</h4>
                            <h6>UserName is {user}</h6>
                            <h6>User Address is {address}</h6>
                            <hr/>
                        </div>
                    )
                }

                }
                
            </AddressContext.Consumer>
        )
    }}
</UserContext.Consumer>


        </div>
    )
}