import React from 'react'
import { useRef } from 'react';
export const UseRefHook = () => {
var H1Container=useRef(null);
var DivContainer=useRef(null);
var formContainer=useRef(null);
var ChangeH1 =()=>{
    H1Container.current.style.color="red";
    DivContainer.current.style.backgroundColor="yellow";
}
var ChangeDiv=()=>{
    DivContainer.current.style.border="2px solid black";
}
var loadData =()=>{
    formContainer.current.children[0].value="ABC";
    formContainer.current.children[1].value="XYZ";
    formContainer.current.children[2].value="PQR";
}
    return (

    <div ref={DivContainer} onClick={ChangeDiv}> 
        <h1 ref={H1Container} onClick={ChangeH1}>Welcome to UseRefHook</h1>
        <form ref={formContainer} >
            <input type="text" placeholder='Enter your text' />
            <input type="text" placeholder='eNTER your age '/>
            <input type="text" placeholder='enter your address'/>

        </form>
        <button onClick={loadData}>Submit</button>
    </div>
  )
}
