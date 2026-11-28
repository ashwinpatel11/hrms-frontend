import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import "./RoleCreate.css";
import Sidebar from "../../layouts/Sidebar";
import { addRole } from "../../api/employeeService";

const EMPTY_ROLE = {
    roleName: "",
    grade: "",
    description: ""
};

const RoleCreate = () => {

    const history = useHistory();

    const [role, setRole] = useState(EMPTY_ROLE);
    const [loading, setLoading] = useState(false);

    // =========================
    // HANDLE CHANGE
    // =========================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setRole((prevRole) => ({
            ...prevRole,
            [name]: value
        }));
    };


    // =========================
    // CREATE ROLE
    // =========================

    const handleSubmit = (e) => {

        e.preventDefault();

        setLoading(true);

        const request = {
            userRole: role.roleName,
            grade: role.grade,
            description: role.description
        };

        console.log("Role Request:", request);

        addRole(request)
            .then((response) => {

                console.log("Role Response:", response.data);

                alert("Role Added Successfully");

                history.push("/roles");

            })
            .catch((error) => {

                console.log("Create Role Error:", error);
                console.log("Status:", error.response?.status);
                console.log("Response:", error.response?.data);

                if (error.response) {

                    const data = error.response.data;

                    if (typeof data === "object") {

                        alert(
                            data.message ||
                            "Unable to create role"
                        );

                    } else {

                        alert(
                            data ||
                            "Unable to create role"
                        );
                    }

                } else {

                    alert("Server Error");

                }

            })
            .finally(() => {

                setLoading(false);

            });
    };


    // =========================
    // CANCEL
    // =========================

    const handleCancel = () => {

        history.push("/roles");

    };


    return (

        <div className="container-fluid role-create-page">

            <div className="row role-create-row">

                {/* =========================
                    SIDEBAR
                ========================= */}

                <div className="col-md-2 p-0 role-create-sidebar">

                    <Sidebar />

                </div>


                {/* =========================
                    MAIN
                ========================= */}

                <div className="col-md-10 p-0 role-create-main">

                    <div className="role-create-content">


                        {/* =========================
                            TOP HEADER
                        ========================= */}

                        <div className="role-create-top-header">


                            {/* Search */}

                            <div className="role-create-search">

                                <span className="role-create-search-icon">
                                    ⌕
                                </span>

                                <input
                                    type="text"
                                    placeholder="Search anything..."
                                />

                                <span className="role-create-search-shortcut">
                                    ⌘ F
                                </span>

                            </div>


                            {/* Header Links */}

                            <div className="role-create-header-links">

                                <span>Documents</span>
                                <span>News</span>
                                <span>Payslip</span>
                                <span>Report</span>

                            </div>


                            {/* Header Right */}

                            <div className="role-create-header-right">

                                <span className="role-create-header-icon">
                                    ✉
                                </span>

                                <span className="role-create-header-icon">
                                    ♧
                                </span>

                                <div className="role-create-user-profile">

                                    <div className="role-create-user-avatar">
                                        A
                                    </div>

                                    <span>
                                        ⌄
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* =========================
                            PAGE CONTAINER
                        ========================= */}

                        <div className="role-create-page-container">


                            {/* =========================
                                PAGE HEADER
                            ========================= */}

                            <div className="role-create-page-header">

                                <div>

                                    <h1>
                                        Create Role
                                    </h1>

                                    <p>
                                        Create a new system role
                                    </p>

                                </div>

                            </div>


                            {/* =========================
                                FORM CARD
                            ========================= */}

                            <div className="role-create-card">


                                {/* CARD HEADER */}

                                <div className="role-create-card-header">

                                    <div>

                                        <h2>
                                            Role Information
                                        </h2>

                                        <p>
                                            Enter the role details below
                                        </p>

                                    </div>

                                </div>


                                {/* CARD BODY */}

                                <div className="role-create-card-body">

                                    <form
                                        onSubmit={handleSubmit}
                                        autoComplete="off"
                                    >


                                        {/* =========================
                                            ROW 1
                                        ========================= */}

                                        <div className="role-form-row">


                                            {/* Role Name */}

                                            <div className="role-form-group">

                                                <label>
                                                    Role Name
                                                    <span>*</span>
                                                </label>

                                                <select
                                                    name="roleName"
                                                    value={role.roleName}
                                                    onChange={handleChange}
                                                    required
                                                >

                                                    <option value="">
                                                        Select Role
                                                    </option>

                                                    <option value="ADMIN">
                                                        Admin
                                                    </option>

                                                    <option value="HR">
                                                        HR
                                                    </option>

                                                    <option value="MANAGER">
                                                        Manager
                                                    </option>

                                                    <option value="DEVELOPER">
                                                        Developer
                                                    </option>

                                                    <option value="CEO">
                                                        CEO
                                                    </option>

                                                    <option value="SUPER_ADMIN">
                                                        Super Admin
                                                    </option>

                                                </select>

                                            </div>


                                            {/* Role Grade */}

                                            <div className="role-form-group">

                                                <label>
                                                    Role Grade
                                                    <span>*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    name="grade"
                                                    value={role.grade}
                                                    onChange={handleChange}
                                                    placeholder="Enter role grade"
                                                    maxLength="5"
                                                    required
                                                />

                                            </div>

                                        </div>


                                        {/* =========================
                                            ROW 2
                                        ========================= */}

                                        <div className="role-form-row">


                                            {/* Description */}

                                            <div className="role-form-group role-description-group">

                                                <label>
                                                    Description
                                                </label>

                                                <textarea
                                                    name="description"
                                                    value={role.description}
                                                    onChange={handleChange}
                                                    placeholder="Enter role description"
                                                    rows="5"
                                                />

                                            </div>


                                            {/* Empty Column */}

                                            <div className="role-form-group role-empty-field">
                                            </div>

                                        </div>


                                        {/* =========================
                                            BUTTONS
                                        ========================= */}

                                        <div className="role-form-actions">


                                            {/* Cancel */}

                                            <button
                                                type="button"
                                                className="role-back-btn"
                                                onClick={handleCancel}
                                                disabled={loading}
                                            >
                                                Cancel
                                            </button>


                                            {/* Create */}

                                            <button
                                                type="submit"
                                                className="role-save-btn"
                                                disabled={loading}
                                            >

                                                {loading
                                                    ? "Creating..."
                                                    : "Create Role"
                                                }

                                            </button>

                                        </div>

                                    </form>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default RoleCreate;