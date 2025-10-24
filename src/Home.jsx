import React from 'react';

export default function Home() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Left: Image */}
        <h1 className='fs-1 text-center text-underline text-primary fw-bold'>NEW WORLD <span className='fs-2'>hospitals</span></h1>
        <div className="col-md-6">
          <img
            src="https://png.pngtree.com/png-vector/20230928/ourmid/pngtree-young-afro-professional-doctor-png-image_10148632.png"
            alt="Example"
            className="img-fluid rounded"
          />
        </div>

        {/* Right: Text */}
        <div className="col-md-6">
          <h3 className='text-success'>OUR SPECIALISTS</h3>
          <p className='fs-3'>
          Cardiologist &#10084;<br />
          Neurologists {'\u{1F9E0}'} <br />
          Dermatologist &#129489; <br />
            Psyciartist &#129516; <br />
            Orthopedic {'\u{2620}'} <br />
            Radiologist {'\u{1FA7B}'}
          </p>
        </div>
      </div>
      <div className="row">
        {/* Patient Section */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title">Patient Services</h3>
              <p className="card-text">
                Access your medical records, book appointments, and view prescriptions.
              </p>
              <a href="/patients" className="btn btn-primary">Go to Patient Portal</a>
            </div>
          </div>
        </div>

        {/* Doctor Section */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title">Doctor Dashboard</h3>
              <p className="card-text">
                Manage appointments, view patient history, and update treatment plans.
              </p>
              <a href="/doctors" className="btn btn-success">Go to Doctor Dashboard</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
