import { useEffect, useState } from "react"

const App = () => {

    const[setup,setSetup]=useState("");
    const[delivery,SetDelivery]=useState("");

    const[isLoading, setIsloading]= useState(false);

    const fetchJokes = async ()=>  {
        setIsloading(true);
        try{
            const response = await fetch("https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart",);
            const data = await response.json();

            setSetup(data.setSetup);
            SetDelivery(data.delivery);

        }

        catch(error){
            console.log("error fetch");
            console.log(error.message);
        } finally{
            setIsloading(false);
        }
    }

    useEffect(()=>{
        fetchJokes();

        return ()=>{

            setSetup("");
            SetDelivery("")
        }
    },[]);
  return (
<>
    {
        isLoading ? (
            <h1>loading...</h1> ) : 
            (
                <div>
                    <div>{setup}</div>
                    <div>{delivery}</div>
                </div>

            )
     }
        
    
</>
  )
}

export default App


