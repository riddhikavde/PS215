import { ComponentF } from "./ComponentF"
import {userContext,AddressContext, UserContext} from "../App"
import {useContext} from "react"

export const ComponentE=()=>
{
    const user=useContext(UserContext)
    const address = useContext(AddressContext)

    return (<div>
        <ComponentF/>
        <h1>In ComponentE Values are:</h1>
        <hr></hr>
        {user} and {address}
    </div>)
}