import React, {useState} from "react";

function UpdateArray(){

    const [foods , setFoods] =useState(["Apple","Banana","Oranges"]);

function handletheFood (){
 const newFood = document.getElementById("foodInput").value;

setFoods([...foods, newFood])
}
    return(<>
    <div>
        <h2>List Of foods</h2>
        <ul>{foods.map((food, index) => <li key={index}>{food}</li>)}</ul>
        <input type="text" id="foodInput" placeholder="Enter Food Name"></input>
        <button onClick={handletheFood}>AddFood</button>
    </div>
    </>);
}

export default UpdateArray