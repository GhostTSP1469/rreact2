import { useState } from 'react'
const Texter = () => {
  const [text, setText] = useState('') 
   const [list,setList]=  useState([])
 
  return (
    <div> 
         <h1>{text}</h1>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} />  
        <input type="text" value={text}  onChange={(e) => setText(e.target.value)} />
           <h1>{list}</h1>
        <button onClick={() => setList([...list,text+""])}>Add</button>
        <button onClick={() => setList([])}>Clear</button>
    </div>
  )
}

export default Texter

  
