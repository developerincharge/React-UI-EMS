import React from 'react'

import './App.css'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import EmployeeComponent from './components/EmployeeComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom' 

function App() {

  return (
    <>
        <BrowserRouter>
            <HeaderComponent />
            <Routes>
                       {/* // Define routes here
                       // http://localhost:3000/ or http://localhost:3000/employees */}
                <Route path = "/" element = {<ListEmployeeComponent />} ></Route>
                <Route path = "/employees" element = {<ListEmployeeComponent />} ></Route>
                       {/* // http://localhost:3000/add-employee */}
                <Route path = "/add-employee" element = {<EmployeeComponent />} ></Route>
                        {/* // http://localhost:3000/edit-employee/:id */}
                <Route path = "/edit-employee/:id" element = {<EmployeeComponent />} ></Route>
                        {/* // http://localhost:3000/delete-employee/:id */}
                <Route path = "/delete-employee/:id" element = {<EmployeeComponent />} ></Route>

            </Routes>
            
            <FooterComponent />
        </BrowserRouter>   
    </>
  )
}

export default App
