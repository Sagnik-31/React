import { useState } from "react"

function MyComponent(){

const [foods, setFood] = useState(["apple", "mango", "banana"])

function addfood(){

    const newfood = document.getElementById("nfood").value;
    document.getElementById("nfood").value = "";

    setFood(f => [...f, newfood])
    
}

function handleRemove(index){

    setFood(foods.filter( (_,i) => i !== index));
}


return (
  <div>
    <h1>Food items</h1>
    <ul>
    {  
        foods.map((food,index) =>
        <li key={index} onClick={() => handleRemove(index)}>{food}</li>)

    }

    <input type="text" id="nfood" placeholder="enter food name" ></input>
    <button onClick={addfood}>AddFood</button>
    </ul>
    </div>
);
}

export default MyComponent