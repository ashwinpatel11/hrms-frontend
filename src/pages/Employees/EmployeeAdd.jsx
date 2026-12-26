import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { addEmployee, getSingleEmployee, getAllRoles } from "../../api/employeeService";
import Sidebar from "../../layouts/Sidebar";

import "./EmployeeAdd.css";

const EMPTY_EMPLOYEE = {
    id: 0,
    name: "",
    email: "",
    password: "",
    mobile: "",
    dateOfBirth: "",
    salary: "",
    role: ""
};

function EmployeeAdd() {

    const { id } = useParams();

    const [employee, setEmployee] = useState(EMPTY_EMPLOYEE);
    const [role, setRole] = useState([]);

    const isEdit = id !== undefined;

    useEffect(() => {

        getAllRoles()
            .then((res) => {
                setRole(res.data);
            })
            .catch((error) => {
                console.log("Get Roles Error:", error);
            });

        if (isEdit) {

            getSingleEmployee(id)
                .then((res) => {
                    console.log("Employee:", res.data);
                    setEmployee(res.data);
                })
                .catch((error) => {
                    console.log("Get Employee Error:", error);
                    alert("Unable to getSingle Employee details in emp add page");
                });

        } else {

            setEmployee(EMPTY_EMPLOYEE);

        }

    }, [id, isEdit]);


    const handleChange = (e) => {

        const { name, value } = e.target;

        setEmployee({
            ...employee,
            [name]: value
        });
    };


    const saveEmployee = () => {

        const request = {
            id: Number(employee.id),
            name: employee.name,
            email: employee.email,
            password: employee.password,
            mobile: employee.mobile,
            dateOfBirth: employee.dateOfBirth,
            salary: employee.salary !== ""
                ? Number(employee.salary)
                : null,
            userRole: employee.role
        };

        console.log("Request:", request);

        addEmployee(request)
            .then((response) => {

                console.log("Response:", response.data);

                alert(
                    isEdit
                        ? "Employee Updated Successfully"
                        : "Employee Added Successfully"
                );

                setEmployee(EMPTY_EMPLOYEE);

            })
            .catch((error) => {

                console.log("Save Employee Error:", error);
                console.log("Status:", error.response?.status);
                console.log("Response:", error.response?.data);

                if (error.response) {

                    const data = error.response.data;

                    if (typeof data === "object") {

                        alert(
                            data.message ||
                            "Validation failed"
                        );

                    } else {

                        alert(
                            data ||
                            "Unable to save employee"
                        );
                    }

                } else {

                    alert("Server Error");

                }

            });
    };


    return (

        <div className="container-fluid employee-add-page">

            <div className="row employee-add-row">

                {/* =========================
                    SIDEBAR
                ========================= */}

                <div className="col-md-2 p-0 employee-add-sidebar">

                    <Sidebar />

                </div>


                {/* =========================
                    MAIN CONTENT
                ========================= */}

                <div className="col-md-10 p-0 employee-add-main">

                    <div className="employee-add-content">


                        {/* =========================
                            TOP HEADER
                        ========================= */}

                        <div className="employee-add-top-header">

                            {/* Search */}

                            <div className="employee-add-search">

                                <span className="employee-add-search-icon">
                                    ⌕
                                </span>

                                <input
                                    type="text"
                                    placeholder="Search anything..."
                                />

                                <span className="employee-add-search-shortcut">
                                    ⌘ F
                                </span>

                            </div>


                            {/* Header Links */}

                            <div className="employee-add-header-links">

                                <span>Documents</span>
                                <span>News</span>
                                <span>Payslip</span>
                                <span>Report</span>

                            </div>


                            {/* Header Right */}

                            <div className="employee-add-header-right">

                                <span className="employee-add-header-icon">
                                    ✉
                                </span>

                                <span className="employee-add-header-icon">
                                    ♧
                                </span>

                                <div className="employee-add-user-profile">

                                    <div className="employee-add-user-avatar">
                                        A
                                    </div>

                                    <span>
                                        ⌄
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* =========================
                            PAGE
                        ========================= */}

                        <div className="employee-add-page-container">


                            {/* Page Header */}

                            <div className="employee-add-page-header">

                                <div>

                                    <h1>
                                        {isEdit
                                            ? "Edit Employee"
                                            : "Add New Employee"}
                                    </h1>

                                    <p>
                                        {isEdit
                                            ? "Update employee information"
                                            : "Create a new employee profile"}
                                    </p>

                                </div>

                            </div>


                            {/* =========================
                                FORM CARD
                            ========================= */}

                            <div className="employee-add-card">

                                <div className="employee-add-card-header">

                                    <div>

                                        <h2>
                                            Employee Information
                                        </h2>

                                        <p>
                                            Enter the employee details below
                                        </p>

                                    </div>

                                </div>


                                <div className="employee-add-card-body">

                                    <form autoComplete="off">


                                        {/* Hidden ID */}

                                        <input
                                            type="hidden"
                                            name="id"
                                            value={employee.id}
                                            onChange={handleChange}
                                        />


                                        {/* =========================
                                            ROW 1
                                        ========================= */}

                                        <div className="employee-form-row">


                                            {/* Name */}

                                            <div className="employee-form-group">

                                                <label>
                                                    Name
                                                    <span>*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={employee.name}
                                                    onChange={handleChange}
                                                    placeholder="Enter employee name"
                                                    autoComplete="off"
                                                />

                                            </div>


                                            {/* Email */}

                                            <div className="employee-form-group">

                                                <label>
                                                    Email
                                                    <span>*</span>
                                                </label>

                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={employee.email}
                                                    onChange={handleChange}
                                                    placeholder="Enter email address"
                                                    autoComplete="off"
                                                />

                                            </div>

                                        </div>


                                        {/* =========================
                                            ROW 2
                                        ========================= */}

                                        <div className="employee-form-row">


                                            {/* Password */}

                                            <div className="employee-form-group">

                                                <label>
                                                    Password
                                                    <span>*</span>
                                                </label>

                                                <input
                                                    type="password"
                                                    name="password"
                                                    value={employee.password}
                                                    onChange={handleChange}
                                                    placeholder="Enter password"
                                                    autoComplete="new-password"
                                                />

                                            </div>


                                            {/* Mobile */}

                                            <div className="employee-form-group">

                                                <label>
                                                    Mobile
                                                    <span>*</span>
                                                </label>

                                                <input
                                                    type="text"
                                                    name="mobile"
                                                    value={employee.mobile}
                                                    onChange={handleChange}
                                                    placeholder="Enter 10 digit mobile number"
                                                    maxLength="10"
                                                    autoComplete="off"
                                                />

                                            </div>

                                        </div>


                                        {/* =========================
                                            ROW 3
                                        ========================= */}

                                        <div className="employee-form-row">


                                            {/* Date of Birth */}

                                            <div className="employee-form-group">

                                                <label>
                                                    Date of Birth
                                                </label>

                                                <input
                                                    type="date"
                                                    name="dateOfBirth"
                                                    value={
                                                        employee.dateOfBirth || ""
                                                    }
                                                    onChange={handleChange}
                                                    max={
                                                        new Date()
                                                            .toISOString()
                                                            .split("T")[0]
                                                    }
                                                />

                                            </div>


                                            {/* Salary */}

                                            <div className="employee-form-group">

                                                <label>
                                                    Salary
                                                </label>

                                                <input
                                                    type="number"
                                                    name="salary"
                                                    value={employee.salary}
                                                    onChange={handleChange}
                                                    placeholder="Enter salary"
                                                    min="0"
                                                    step="0.01"
                                                />

                                            </div>

                                        </div>


                                        {/* =========================
                                            ROW 4
                                        ========================= */}

                                        <div className="employee-form-row">


                                            {/* Role */}

                                            <div className="employee-form-group">

                                                <label>
                                                    Role
                                                    <span>*</span>
                                                </label>

                                                <select
                                                    name="role"
                                                    value={employee.role}
                                                    onChange={handleChange}
                                                >

                                                    <option value="">
                                                        Select Role
                                                    </option>

                                                    {role.map((roleItem) => (

                                                        <option
                                                            key={roleItem.id}
                                                            value={roleItem.name}
                                                        >
                                                            {roleItem.name}
                                                        </option>

                                                    ))}

                                                </select>

                                            </div>


                                            {/* Empty column */}

                                            <div className="employee-form-group employee-empty-field">
                                            </div>

                                        </div>


                                        {/* =========================
                                            BUTTONS
                                        ========================= */}

                                        <div className="employee-form-actions">

                                            <Link
                                                to="/employees"
                                                className="employee-back-btn"
                                            >
                                                Cancel
                                            </Link>

                                            <button
                                                type="button"
                                                className="employee-save-btn"
                                                onClick={saveEmployee}
                                            >
                                                {isEdit
                                                    ? "Update Employee"
                                                    : "Save Employee"}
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
}

export default EmployeeAdd;