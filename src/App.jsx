import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PatientsLogin from './PatientsLogin.jsx'
import Home from './Home.jsx'
import DoctorsLogin from './DoctorsLogin.jsx'
import Patient from './Patient.jsx'
import Doctor from './Doctor.jsx'
import Navbar from './Navbar.jsx'


export default function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/PatientsLogin' element={<PatientsLogin/>} />
          <Route path='/DoctorsLogin' element={<DoctorsLogin/>} />
          <Route path='/patient' element={<Patient/>} />
          <Route path='/doctor' element={<Doctor/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}