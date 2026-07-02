// import { useState } from "react";

import { useEffect, useState } from "react";


function App(){
  const [users, setUsers] = useState([]);
  // const [name, setName] = useState("");
  const [count, setCount] = useState(30);
  
  useEffect(()=> {
    async function userProfile() {
    const response = await fetch(`https://openapi.programming-hero.com/api/plants?per_page=${count}`);
    const data = await response.json();
    // console.log(data.plants);
    setUsers(data.plants);
    console.log("hello");
    }

    userProfile();

  },[count])

  // function handleChange(e){
  //   console.log(e.target.value);
  //   setName(e.target.value.toUpperCase());
  // }
  


  return(
      <>
        <h1>GitHub Users</h1>
        <input type="number" value={count} onChange={(e)=>setCount(e.target.value)}></input>
        <div style={{display:"flex", justifyContent:"center", alignItems:"center", flexWrap:"wrap", gap:"5px"}}>
          {
            users.map(user =>(
              // console.log(user)
              <img src={user.image} height={"100px"} width={"100px"} key={user.id}></img>
            ))
            
          }
        </div>
        
      </>


    )
}



export default App;