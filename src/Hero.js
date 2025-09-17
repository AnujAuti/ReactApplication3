import React from 'react'

export const Hero = ({heroname}) => {
    if(heroname==="joker"){
        throw new Error("Not a hero");
    }
  return (
    <div>
        <h4>{heroname}</h4>
    </div>
  )
}
