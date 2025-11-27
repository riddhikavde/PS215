import { ItemContext} from "../App";
import { useContext } from "react";
import React from "react"
export const WishlistComponent = ()=>{
    const Item = useContext(ItemContext);
    return (
        <div>
<h4>ItemContext Component</h4>
<h6>Item is {Item}</h6>

<hr/>
<ItemContext.Consumer>
    {(Item)=> {
        return (
                        <div>
                            <h4>Item Component</h4>
                            <h6>UserName is {Item}</h6>
                            <hr/>
                        </div>
                    )
    }}
</ItemContext.Consumer>
        </div>
    )
}