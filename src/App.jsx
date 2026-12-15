import React, { useState } from 'react'
import Model from './Model'

function App() {
  // const [count, setCount] = useState(0)

  // function Counter(){
  //   setCount(count +1)
  // }

  const [isOpen, setIsOpen] = useState(false);

  function openModel(){
    setIsOpen(!isOpen)
  }
  return (
    <>
    <button 
    onClick={openModel}
    className='bg-amber-600 mt-10 ml-10 p-3 text-black rounded-lg cursor-pointer'>{isOpen && ( <h1>Hide</h1>)}{ !isOpen && ( <h1>Submit</h1>)}</button>
    {
      isOpen && (
        <Model /> 
      )
    } 
    
    </>
    // <div>App
    //   <h1>{count}</h1>
    //   <button
    //   onClick={Counter}
    //   className='bg-lime-400 text-black px-4 py-2 rounded-lg ml-10 cursor-pointer '>click me</button>
    // </div>
  )
}

export default App