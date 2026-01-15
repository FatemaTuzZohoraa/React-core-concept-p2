import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Baller from './baller'
import Library from './library'

function App() {
  function handleClick(){
    alert('i am clicked')
  }
const handleClick3 = ()=>{
  alert('clicked 3')
}
const handleClick5 = (num)=>{
  const newNum=num+5;
  alert(newNum);
}
const books=[
  {id:1,name:'physics',price:250},
  {id:2,name:'chemistry',price:250},
  {id:3,name:'biology',price:250}
]
  return (
    <>  
    {/* <Library books={books}></Library>    
      <h1>Vite + React</h1>
      <Baller></Baller> */}
      
      <Counter></Counter>
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2(){
      alert('i m clicked 2')
      }}>Click 2</button>
      <button onClick={handleClick3} >click 3</button>
      <button onClick={()=>{
        alert('clicked 4')
      }}>click 4</button>
      {/* <button onClick={handleClick5(7)}>click 5</button> */}
      <button onClick={()=>handleClick5(8)}>click 6</button>
    </>
  )
}

export default App
