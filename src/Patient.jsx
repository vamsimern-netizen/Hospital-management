import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Patient() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    loadPatients();
  }, []);

  function loadPatients() {
    axios
      .get('https://doc-back.onrender.com/patients')
      .then((res) => {
        setPatients(res.data);
      })
      .catch((err) => {
        console.error('Error fetching patients:', err);
      });
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Patients List</h2>
      <div className="row">
        {patients.length === 0 ? (
          <p className="text-center">No patients found.</p>
        ) : (
          patients.map((i, index) => (
            <div className="col-md-4 mb-3" key={index}>
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Patient: {i.name}</h5>
                  <p className="card-text"><strong>Age:</strong> {i.age}</p>
                  <p className="card-text"><strong>Gender:</strong> {i.gender}</p>
                  <p className="card-text"><strong>Weight:</strong> {i.weight}</p>
                  <p className="card-text"><strong>Disease:</strong> {i.disease}</p>

                  {/* Doctor Details */}
                  {i.doctor ? (
                    <>
                      <hr />
                      <p className="fw-bold mb-1">Doctor Details</p>
                      <p className="card-text"><strong>ID:</strong> {i.doctor.id}</p>
                      <p className="card-text"><strong>Name:</strong> {i.doctor.name}</p>
                      <p className="card-text"><strong>Specialization:</strong> {i.doctor.specialization}</p>
                    </>
                  ) : (
                    <p className="text-muted">No doctor assigned.</p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}