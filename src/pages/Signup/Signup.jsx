import React, { useState } from "react";
import axios from "axios";
//import Swal from "sweetalert2";
import { Link } from "react-router-dom";

function Signup() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");

    const register = () => {

        const employee = {
            name: fullName,
            email: email,
            mobile: mobile,
            password: password
        };

        axios.post("http://localhost:8080/user/addEmp", employee)
            .then((response) => {
               // alert("Registration Successful");
                alert(response.data);
            })
            .catch((error) => {
                console.error(error);
                alert("Registration Failed");
            });

    };
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">

                    <div className="card shadow p-4">

                        <h3 className="text-center mb-4">
                            Sign Up
                        </h3>

                        <input
                            className="form-control mb-3"
                            placeholder="Full Name"

                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                        />

                        <input
                            className="form-control mb-3"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}

                        />

                        <input
                            className="form-control mb-3"
                            placeholder="Mobile"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}

                        />
                        <input
                            type="password"
                            className="form-control mb-3"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}

                        />

                        <button className="btn btn-success w-100" onClick={register}>
                            Register
                        </button>
                        <p className="text-center mt-3">
                            Already You have an account?
                            <Link to="/login"> Login</Link>
                        </p>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default Signup;