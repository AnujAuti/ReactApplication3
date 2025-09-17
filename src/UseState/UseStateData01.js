import React from 'react'
import { useState } from 'react';
export const UseStateData01 = () => {
    var[name,setName] = useState("Anuj");
    var changename = () =>{ 
      setName("Aryan");
    }
  return (
    <div>
        <h3>{name}</h3>
        <button onClick={changename}>Change name </button>
    </div>
  )


}
<h3></h3>