import React, { useState } from "react";
import axios from "axios";

export default function DoctorsLogin() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender,setGender] = useState("");
  const [salary,setSalary]= useState("");
  const [specialization,setSpecialization] = useState("");
  const [id,setId] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // Prevent page reload
    const newUser = { name, age, gender, salary, specialization, id };
    console.log(newUser);

    axios.post("https://doc-back.onrender.com/doctors", newUser)
      .then((res) => {
        console.log(res);
        setName('');
        setAge('');
        setGender('');
        setSalary('');
        setSpecialization('');
        setId('');
      });
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-center mb-4">Doctor Login</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    placeholder="Enter name"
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
                    placeholder="Enter age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="gender" className="form-label">Gender</label>
                  <input
                    type="text"
                    className="form-control"
                    id="gender"
                    placeholder="Enter gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                  />
                </div>
                 <div className="mb-3">
                  <label htmlFor="salary" className="form-label">Salary</label>
                  <input
                    type="number"
                    className="form-control"
                    id="salary"
                    placeholder="Enter Salary"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    required
                  />
                </div>
                 <div className="mb-3">
                  <label htmlFor="specialization" className="form-label">Specialization</label>
                  <input
                    type="text"
                    className="form-control"
                    id="specialization"
                    placeholder="Enter Specialization"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    required
                  />
                </div>
                 <div className="mb-3">
                  <label htmlFor="Id" className="form-label">Id</label>
                  <input
                    type="number"
                    className="form-control"
                    id="id"
                    placeholder="Enter Id"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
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