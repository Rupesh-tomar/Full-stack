import { useEffect, useState } from "react"

const Sample = () => {
  
  const [text,setText]=useState("");

  const [text2,setText2]=useState("");

  function taketext(e){

    setText(e.target.value);

  }


   useEffect(() => {
    console.log(text2 + Math.floor(Math.random() * 10));
  }, [text2]);


  return (
<>
    <div>Sample</div>
    
    <input type="text" name="sometext" id="someText" className="border" onChange={taketext}/>
    
    <input type="text2" name="sometext" id="someText" className="border"  onChange= {(e)=>setText2(e.target.value)}/>
    <p>{text}</p>
    <p>{text2}</p>


</>
  )
}

export default Sample;

