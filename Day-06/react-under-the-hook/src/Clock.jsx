import { useState } from "react";
import Counting from "./Counting";


function Clock(){
    const [clocks, setClocks] = useState(["A", "B", "C"]);

    function handleChange(){
        setClocks(["D", ...clocks]);
    }
    

    return(
        <>
        <button onClick={handleChange}>Increment Clock</button>
        <div style={{display:"flex", justifyContent:"center", alignItems:"center", flexWrap:"wrap", gap:"10px"}}>
            {
                clocks.map(clock => <Counting key={clock} clock = {clock}></Counting>)
            }
        </div>
        
        </>
    )


}


export default Clock;