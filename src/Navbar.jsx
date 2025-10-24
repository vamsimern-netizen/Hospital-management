import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
    return (
        <div className='navbar'>
            <Link to="/">Home</Link>
            <Link to="/PatientsLogin">Patients Login</Link>
            <Link to="/DoctorsLogin">Doctors Login</Link>
            <Link to="/patient">Patient</Link>
            <Link to="/doctor">Doctor</Link>


        </div>
    )
}