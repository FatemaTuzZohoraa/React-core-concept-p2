import { useState } from "react"

export default function Baller(){
   const [balls,setBalls]=useState(0);
   const handleBall=()=>{
     const newBall=balls+1;
      setBalls(newBall);
   }
   const handleSix=()=>{
     const newBall=balls+6;
      setBalls(newBall);
   }
  return(
   <div>
    <h3>Balls:{balls}</h3>
    <button onClick={handleBall}>Ball</button>
    <button onClick={handleSix}>six ball</button>
   </div>

  )
}