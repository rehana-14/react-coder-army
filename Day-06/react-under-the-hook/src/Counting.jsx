import { useState } from "react";


function Counting({clock}){
    const [count, setCount] = useState(0);

    return(
        <>
        <div style={{border:"2px solid blue", padding:"5px"}}>
            <p>Counter for clock: {clock}</p>
            <h2>Counter: {count}</h2>
            <button onClick={()=> setCount(count+1)}>Increment</button>
        </div>

        
        
        </>
    )



}

export default Counting;