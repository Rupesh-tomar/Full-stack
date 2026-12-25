import Header from "./Components/Header";
import Register from "./Pages/Register";
import Login from "./Pages/login";
import Home from "./Pages/Home";

import { BrowserRouter , Router ,Route, Routes } from "react-router-dom";
const App = () => {
  return (
    <>

    <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Home />}></Route>
     <Route path="/register" element={<Register />}></Route>
     <Route path="/login" element={<Login />}></Route>
     
    </Routes>
    </BrowserRouter>
      
      
    </>
  );
};

export default App;



