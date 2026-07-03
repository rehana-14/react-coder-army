import { useCallback, useMemo, useState } from 'react'
import Sum from './Sum'
import Post from './Post';

function App() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(100000);

  // function countPrime(){
  //   let total = 0;
  //   if(number > 1){
  //     total++;
  //   }

  //   for(let i=3; i<=number; i++){
  //     total++;
  //     for(let j=2; j<i; j++){
  //       if(i%j == 0){
  //         total--;
  //         break;
  //       }
  //     }
  //   }

  //   return total;
  // }

  const prime = useMemo(()=>{
     let total = 0;
    if(number > 1){
      total++;
    }

    for(let i=3; i<=number; i++){
      total++;
      for(let j=2; j<i; j++){
        if(i%j == 0){
          total--;
          break;
        }
      }
    }

    return total;
  }, [number]);
  
  const handleClick = useCallback(()=>{
    console.log("Handle Click", count);
  }, [count]);
  
  // const obj = useMemo(()=>{
  //   return {name:"Rehana", age:20};
  // }, []);

  // function add(){
  //   console.log("hello");
  
  // }

  // const result = add();

  const add = useCallback(()=>{
    console.log("hallo");
  },[]);



  console.log("app render");

  return (
    <>
    <h1>Counter: {count}</h1>
    <button onClick={()=> setCount(count+1)}>Increment</button>
    <h2>Your Current Number: {number}</h2>
    <button onClick={()=> setNumber(number+10000)}>Increment Number</button>
    <h2>Total Prime Number: {prime}</h2>
    <Sum number={number}></Sum>
    <button onClick={handleClick}>Click</button>
    <Post value = {add}></Post>
    </>
  )
}

export default App
