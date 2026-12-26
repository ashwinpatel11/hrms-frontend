import axios from "axios";
import React, { useState } from "react";
import "./Login.css";


function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    
const handleLogin = async (e) => {

    e.preventDefault();

    if (!email.trim()) {
        alert("Please enter email");
        return;
    }

    if (!password) {
        alert("Please enter password");
        return;
    }

    const request = {
        email: email.trim(),
        password: password
    };

    try {

        console.log("Environment:", process.env.NODE_ENV);
        console.log("API URL:", api.defaults.baseURL + "/auth/login");
        console.log("Login Request:", { email: request.email });

        const response = await api.post("/auth/login", request);

        console.log("Login Response:", response.data);

        if (response.data && response.data.token) {
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("username", response.data.username);
            localStorage.setItem("role", response.data.role);
            console.log("Login successful");
            window.location.href = "/dashboard";

        } else {
            console.log("Token not received:", response.data);
            alert( response.data?.message ||"Login failed: Token not received");
        }

    } catch (error) {
        console.error("Login Error:", error);
        console.error("Error Message:", error.message);
        console.error("Status:", error.response?.status);
        console.error("Error Response:", error.response?.data);

        if (error.response) {

            alert(error.response.data?.message ||"Login failed. Status: " + error.response.status);

        } else if (error.request) {

            alert("Backend server not responding.");

        } else {

            alert("Error: " + error.message);
        }
    }
};


    return (

        <div className="login-page">

            <div className="login-container">

                {/* TOP BAR (agar nahi chahiye to ye ek div delete kar do) */}
                <div className="login-header">Login</div>

                <div className="login-body">

                    {/* LEFT SIDE : FORM */}

                    <div className="login-left">

                        <div className="brand">

                            <svg className="brand-logo" viewBox="0 0 64 48" aria-hidden="true">
                                <g fill="#3f8fd2">
                                    <circle cx="13" cy="15" r="6" />
                                    <path d="M3 38c0-8 4-13 10-13s10 5 10 13z" />
                                    <circle cx="51" cy="15" r="6" />
                                    <path d="M41 38c0-8 4-13 10-13s10 5 10 13z" />
                                </g>
                                <g fill="#174f86">
                                    <circle cx="32" cy="10" r="8" />
                                    <path d="M17 42c0-11 6-18 15-18s15 7 15 18z" />
                                </g>
                            </svg>

                            <span className="brand-name">HRMS</span>

                            <div className="brand-tagline">
                                <span>People</span>
                                <i></i>
                                <span>Process</span>
                                <i></i>
                                <span>Progress</span>
                            </div>

                        </div>

                        <h2 className="signin-title">
                            Sign In to Your Account
                        </h2>

                        <form onSubmit={handleLogin}>

                            {/* EMAIL */}

                            <div className="form-group">

                                <div className="input-wrapper">

                                    <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <circle cx="12" cy="8" r="4" />
                                        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                                    </svg>

                                    <input
                                        type="email"
                                        placeholder="Username / Email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        autoComplete="off"
                                    />

                                </div>

                            </div>


                            {/* PASSWORD */}

                            <div className="form-group">

                                <div className="input-wrapper">

                                    <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="4" y="10" width="16" height="11" rx="2" />
                                        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                                        <circle cx="12" cy="15.5" r="1" fill="currentColor" />
                                    </svg>

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        autoComplete="new-password"
                                    />

                                    <button
                                        type="button"
                                        className="password-button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >
                                        {showPassword ? "◉" : "◌"}
                                    </button>

                                </div>

                            </div>


                            {/* REMEMBER + FORGOT */}

                            <div className="login-options">

                                <label className="remember">

                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) =>
                                            setRememberMe(
                                                e.target.checked
                                            )
                                        }
                                    />

                                    <span>
                                        Remember me
                                    </span>

                                </label>

                                <button
                                    type="button"
                                    className="forgot-password"
                                >
                                    Forgot Password?
                                </button>

                            </div>


                            {/* LOGIN BUTTON */}

                            <button
                                type="submit"
                                className="login-button"
                            >
                                Login
                            </button>

                        </form>

                        <p className="copyright">
                            © 2026 HRMS. All rights reserved.
                        </p>

                    </div>


                    {/* RIGHT SIDE : INFO PANEL */}

                    <div className="login-right">

                        <svg className="illustration" viewBox="0 0 200 140" aria-hidden="true">
                            <ellipse cx="100" cy="118" rx="88" ry="14" fill="#c9d7ec" />
                            <ellipse cx="100" cy="116" rx="60" ry="9" fill="#dbe5f4" />

                            {/* back row (lighter) */}
                            <g fill="#b5c8e6">
                                <circle cx="132" cy="22" r="7" />
                                <rect x="124" y="31" width="16" height="48" rx="7" />
                                <circle cx="160" cy="26" r="7" />
                                <rect x="152" y="35" width="16" height="50" rx="7" />
                            </g>

                            {/* front row */}
                            <g fill="#7c9bd0">
                                <circle cx="42" cy="38" r="8" />
                                <rect x="32" y="48" width="20" height="56" rx="9" />
                            </g>
                            <g fill="#6f90c9">
                                <circle cx="74" cy="34" r="8" />
                                <rect x="64" y="44" width="20" height="60" rx="9" />
                            </g>
                            <g fill="#7c9bd0">
                                <circle cx="106" cy="52" r="7" />
                                <rect x="97" y="61" width="18" height="46" rx="8" />
                            </g>
                            <g fill="#a3bae0">
                                <circle cx="132" cy="64" r="6" />
                                <rect x="124" y="72" width="16" height="38" rx="7" />
                            </g>
                        </svg>

                        <div className="tagline">
                            <p>Better People</p>
                            <p>Better Workplaces</p>
                            <p>A Stronger Tomorrow</p>
                        </div>

                        <svg className="right-wave" viewBox="0 0 200 110" preserveAspectRatio="none" aria-hidden="true">
                            <path d="M0 110V82C40 70 90 60 200 20V110Z" fill="#c3d3ec" opacity="0.7" />
                            <path d="M30 110C80 90 130 78 200 62V110Z" fill="#a9bfe4" opacity="0.8" />
                        </svg>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;
