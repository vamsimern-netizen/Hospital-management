import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Doctor() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    loadDoctors();
  }, []);

  function loadDoctors() {
    axios
      .get('https://doc-back.onrender.com/doctors')
      .then((res) => {
        setDoctors(res.data);
      })
      .catch((err) => {
        console.error('Error fetching doctors:', err);
      });
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Doctors List</h2>
      <div className="row">
        {doctors.length === 0 ? (
          <p className="text-center">No doctors found.</p>
        ) : (
          doctors.map((doctor) => (
            <div className="col-md-4 mb-3" key={doctor.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{doctor.name}</h5>
                  <p className="card-text"><strong>ID:</strong> {doctor.id}</p>
                  <p className="card-text"><strong>Age:</strong> {doctor.age}</p>
                  <p className="card-text"><strong>Gender:</strong> {doctor.gender}</p>
                  <p className="card-text"><strong>Salary:</strong> {doctor.salary}</p>
                  <p className="card-text"><strong>Specialization:</strong> {doctor.specialization}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}