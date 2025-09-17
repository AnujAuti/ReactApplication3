import React from 'react'

export const UseStateData = () => {
    var name = "Anuj";
    var changename = () =>{ 
      console.log(name);
      name = "Aryan";
      console.log(name);
    }
      return (
    <div>
        <h3> {name}</h3>
        <button onClick={changename}>Change name </button>
    </div>
  )
}
