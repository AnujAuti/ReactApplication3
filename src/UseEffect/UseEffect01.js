import React, {useEffect} from 'react'
import { useState } from 'react';

export const UseEffect01 = () => {
  var[name,setName]=React.useState("Anuj");
  var[initial,setInitial]=useState("shivam");
  var[mount,setMount]=useState(false);
  var changename=()=>{
    setName("Aryan");
  }
  var changename1=()=>{
    setInitial("yaman");
    setMount(true);
  }
    useEffect(()=>{
        if(mount==true){
        alert("Hello , good eveniing all ")
        }
        else{
            setMount(false);
        }   
    },[initial,mount]);

    return (
    <div>
        <button onClick={changename}>Change Name</button>
        <h2>{name}</h2>
        <button onClick={changename1}>Change Initial</button>
        <h2>{initial}</h2>
    </div>
  )
}
