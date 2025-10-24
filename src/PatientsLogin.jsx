import React, { useState } from "react";
import axios from "axios";

export default function PatientsLogin() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [disease, setDisease] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [specialization, setSpecialization] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newUser = {
      name,
      age,
      weight,
      gender,
      disease,
      doctor: {
        id: doctorId,
        name: doctorName,
        specialization,
      },
    };

    axios
      .post("https://doc-back.onrender.com/patients", newUser)
      .then((res) => {
        console.log("Submitted:", res.data);

        // ✅ Clear all fields after successful submission
        setName("");
        setAge("");
        setWeight("");
        setGender("");
        setDisease("");
        setDoctorId("");
        setDoctorName("");
        setSpecialization("");
      })
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-center mb-4">Patient Registration</h3>
              <form onSubmit={handleSubmit}>
                {/* Patient Fields */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Patient Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="age" className="form-label">Age</label>
                  <input
                    type="number"
                    className="form-control"
                    id="age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="weight" className="form-label">Weight</label>
                  <input
                    type="number"
                    className="form-control"
                    id="weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="gender" className="form-label">Gender</label>
                  <input
                    type="text"
                    className="form-control"
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="disease" className="form-label">Disease</label>
                  <input
                    type="text"
                    className="form-control"
                    id="disease"
                    value={disease}
                    onChange={(e) => setDisease(e.target.value)}
                    required
                  />
                </div>

                {/* Doctor Fields */}
                <hr />
                <h5 className="mb-3">Doctor Details</h5>
                <div className="mb-3">
                  <label htmlFor="doctorId" className="form-label">Doctor ID</label>
                  <input
                    type="text"
                    className="form-control"
                    id="doctorId"
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="doctorName" className="form-label">Doctor Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="doctorName"
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="specialization" className="form-label">Specialization</label>
                  <input
                    type="text"
                    className="form-control"
                    id="specialization"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">Submit</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}