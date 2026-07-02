import { useState } from "react";
import Food from "./Food";


function List(){
    const [foodItems, setFoodItems] = useState(["Orange", "Apple", "Banana"]);
    
    function handleChange(){
        setFoodItems(["Mango", ...foodItems]);

    }


    return(
        <>
        <button onClick={handleChange}>Add to Food Cart</button>
        <Food foods = {foodItems}></Food>
        </>
    )

}

export default List;