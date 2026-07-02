import { useState } from "react";


function Counter(){
    const[count, setCount] = useState(0);
    console.log("hello");

     return(
      <>
      <p>This is the Counter App</p>
      <h1>Counter: {count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <button onClick={()=>setCount(count-1)}>Decrement</button>
      
      
      </>
    )
}

export default Counter;