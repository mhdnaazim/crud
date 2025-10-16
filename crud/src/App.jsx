import React from "react";
import Register from "./Components/Pages/Register";
import Login from "./Components/Pages/Login";
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import Landing from "./Components/Pages/Landing";
import AdminHome from "./Components/Pages/AdminHome";
import AddUser from "./Components/Admin/AddUser";
import EditPage from "./Components/Admin/EditPage";

const App = () => {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path ="/" element = {<Register/>} />
        <Route path ="/login" element = {<Login/>} />
        <Route path ="/home" element = {<Landing/>} />
        <Route path ="/adminHome" element = {<AdminHome/>} />
        <Route path ="/edit/:id" element = {<EditPage/>} />
        <Route path ="/addUser" element = {<AddUser/>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App