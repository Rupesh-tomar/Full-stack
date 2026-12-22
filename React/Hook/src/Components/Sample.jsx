import { useState } from "react"

const App = () => {
  const [text,setText]=useState("");

  function taketext(e){
    setText(e.target.value);
  }
  return (
<>
    <div>App</div>
    <input type="text" name="sometext" id="someText" className="border" onChange={taketext}/>
    <p>{text}</p>

    <Login />
</>
  )
}

export default App