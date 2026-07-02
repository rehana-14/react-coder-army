import { useEffect, useState } from "react";



function Clock(){
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const [show, setShow] = useState(true);

    useEffect(()=>{
        if(!show)
            return;
        
          const intervelId = setInterval(() => {
          setTime(new Date().toLocaleTimeString())
          console.log("hi");
          },1000);

          return ()=>{
            clearInterval(intervelId);
          }
    },[show])

  return(
    <>
    <button onClick={()=>setShow(!show)}>{show? "Hide" :"Show"}</button>
    {
        show&&<h1>Current Time: {time} </h1>
    }
    
    
    </>
  )
}

export default Clock;