import { Fragment, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "axios";

export default function SignupPage() {
  var baseUrl = import.meta.env.VITE_API_BASE_URL;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    blood_group: "A+",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post(`${baseUrl}/register-donar`, formData);
      alert(response.data.msg);
    } catch (error) {
      alert("Registration failed");
      console.error(error);
    }
  };

  return (
    <Fragment>
      <Navbar />

      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-6 col-lg-5">
            <h1 className="text-center mb-4">Sign Up</h1>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                className="form-control mb-3"
                placeholder="Enter Name"
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                className="form-control mb-3"
                placeholder="Enter Email"
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone_number"
                className="form-control mb-3"
                placeholder="Enter Phone Number"
                onChange={handleChange}
                required
              />

              <select
                name="blood_group"
                className="form-select mb-3"
                onChange={handleChange}
              >
                {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>

              <textarea
                name="address"
                rows="4"
                className="form-control mb-3"
                placeholder="Enter your Address"
                onChange={handleChange}
                required
              ></textarea>

              <button className="btn btn-danger w-100">
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </Fragment>
  );
}
