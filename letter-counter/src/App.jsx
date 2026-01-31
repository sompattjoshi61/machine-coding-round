import './App.css'
import { useState } from 'react'

function App() {
  //Creating state first
  const [val, setValue] = useState("") 
  const [word, setWord] = useState("")

  const handleChange = (e) => {
    const data = e.target.value.split(" ")
    console.log(data) // we can remove this line after when we commplete the task 

    if(data.length <=5) {
      setValue(e.target.value)
      setWord(data.length)
    } else {
      alert("You can't enter more than 5 words")
    }
  }

  return (
    <>
      <div>
        <h3>Letter Count : {val.length}</h3>
        <h3>Word Count : {word}</h3>
        <input value = {val} onChange = {(e) => handleChange(e)} />
      </div>
    </>
  )
}

export default App
