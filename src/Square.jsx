import { useState } from 'react'
import './App.css'

function Square({value , onclick}) {
//   const [value, setValue] = useState(null)

//   const ClickFunc =()=>{
//     setValue("x")
//   }

  return (
    <button className="square" onClick={onclick}>
        {value}
    </button>
  )
}

export default Square