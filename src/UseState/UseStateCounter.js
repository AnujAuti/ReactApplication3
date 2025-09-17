import React from 'react'
import { useState } from 'react';
export const UseStateCounter = () => {
  var [counter,setCounter] = useState(0);
    var increment = () =>{
        counter ++;
        setCounter(counter);
    }   
    var decrement = () =>{
        counter --;
        setCounter(counter);
    }


  return (
    <div>
        <h3>{counter} </h3>
        <button onClick={increment}>Increment</button>
       <h3>{counter} </h3>
        <button onClick={decrement}>decrement</button>
    </div>
  )
}
