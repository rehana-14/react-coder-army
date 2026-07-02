import { useState } from "react";


function App(){
  const[count, setCount] = useState([10, 20, 30]);
  
  function handleChange(){
    // count.push(40);
    setCount([... count,40]);
  }
  // console.log("hi");
   
    return(
      <>
      <p>This is the counter for React App</p>
      <h1>Counter: {count}</h1>
      <button onClick={handleChange}>Increment</button>
      {/* <button onClick={()=>setCount(count-1)}>Decrement</button> */}
      
      
      </>
    )
}


export default App;