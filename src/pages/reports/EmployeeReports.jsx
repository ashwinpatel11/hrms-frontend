import React, { useEffect, useState } from "react";
import Sidebar from "../../layouts/Sidebar";
import { getAllEmployees } from "../../api/employeeService";

import "./EmployeeReports.css";


function EmployeeReports() {

    /* =====================================================
       STATE
    ===================================================== */

    const [employees, setEmployees] = useState([]);

    const [search, setSearch] = useState("");
    const [role, setRole] = useState("");
    const [status, setStatus] = useState("");

    const [currentPage, setCurrentPage] = useState(1);


    /* =====================================================
       GET EMPLOYEES
    ===================================================== */

    useEffect(() => {

        getAllEmployees()
            .then((res) => {

                setEmployees(res.data || []);

                console.log(
                    "Report Employees:",
                    res.data
                );

            })
            .catch((error) => {

                console.error(
                    "Error fetching employees:",
                    error
                );

            });

    }, []);


    /* =====================================================
       FILTER
    ===================================================== */

    const filteredEmployees = employees.filter((employee) => {

        const searchText = search
            .toLowerCase()
            .trim();


        const employeeId =
            employee.id !== undefined &&
            employee.id !== null
                ? employee.id.toString()
                : "";


        const employeeName =
            employee.name || "";


        const employeeEmail =
            employee.email || "";


        const employeeMobile =
            employee.mobile || "";


        const employeeRole =
            employee.role || "";


        /* Search */

        const matchesSearch =
            employeeId
                .toLowerCase()
                .includes(searchText) ||

            employeeName
                .toLowerCase()
                .includes(searchText) ||

            employeeEmail
                .toLowerCase()
                .includes(searchText) ||

            employeeMobile
                .toString()
                .toLowerCase()
                .includes(searchText) ||

            employeeRole
                .toLowerCase()
                .includes(searchText);


        /* Role */

        const matchesRole =
            role === "" ||
            employeeRole === role;


        /* Status */

        /*
         * EmployeeList currently displays Active
         * for every employee.
         *
         * If backend later provides employee.status,
         * this will automatically use it.
         */

        const employeeStatus =
            employee.status || "Active";


        const matchesStatus =
            status === "" ||
            employeeStatus === status;


        return (
            matchesSearch &&
            matchesRole &&
            matchesStatus
        );

    });


    /* =====================================================
       RESET
    ===================================================== */

    const handleReset = () => {

        setSearch("");
        setRole("");
        setStatus("");
        setCurrentPage(1);

    };


    /* =====================================================
       EXPORT CSV
    ===================================================== */

    const handleExport = () => {

        const headers = [
            "Employee ID",
            "Name",
            "Email",
            "Mobile",
            "Role",
            "Status"
        ];


        const rows = filteredEmployees.map(
            (employee) => {

                const employeeStatus =
                    employee.status || "Active";


                return [
                    employee.id || "",
                    employee.name || "",
                    employee.email || "",
                    employee.mobile || "",
                    employee.role || "",
                    employeeStatus
                ];

            }
        );


        const csvContent = [

            headers.join(","),

            ...rows.map((row) =>

                row
                    .map((value) => {

                        const safeValue =
                            String(value)
                                .replace(/"/g, '""');

                        return `"${safeValue}"`;

                    })
                    .join(",")

            )

        ].join("\n");


        const blob = new Blob(
            [csvContent],
            {
                type: "text/csv;charset=utf-8;"
            }
        );


        const url =
            URL.createObjectURL(blob);


        const link =
            document.createElement("a");


        link.href = url;


        link.setAttribute(
            "download",
            "employee-report.csv"
        );


        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);


        URL.revokeObjectURL(url);

    };


    /* =====================================================
       PRINT
    ===================================================== */

    const handlePrint = () => {

        window.print();

    };


    /* =====================================================
       SUMMARY
    ===================================================== */

    const totalEmployees =
        employees.length;


    const activeEmployees =
        employees.filter(
            (employee) =>
                (employee.status || "Active") ===
                "Active"
        ).length;


    const inactiveEmployees =
        employees.filter(
            (employee) =>
                employee.status === "Inactive"
        ).length;


    /*
     * New Employees:
     *
     * Currently backend response shown in
     * EmployeeList does not confirm joiningDate.
     *
     * Therefore we use total employees here.
     *
     * Once joiningDate is available from backend,
     * this can be changed to date-based calculation.
     */

    const newEmployees =
        employees.length;


    /* =====================================================
       ROLE LIST
    ===================================================== */

    const roles = [
        ...new Set(
            employees
                .map((employee) => employee.role)
                .filter(Boolean)
        )
    ];


    /* =====================================================
       RETURN
    ===================================================== */

    return (

        <div className="container-fluid employee-page">

            <div className="row employee-page-row">


                {/* =================================================
                   SIDEBAR
                ================================================= */}

                <div className="col-md-2 p-0 employee-sidebar">

                    <Sidebar />

                </div>


                {/* =================================================
                   MAIN CONTENT
                ================================================= */}

                <div className="col-md-10 p-0 employee-main">

                    <div className="employee-content">


                        {/* =================================================
                           TOP HEADER
                        ================================================= */}

                        <div className="employee-top-header">


                            {/* Search */}

                            <div className="employee-top-search">

                                <span className="employee-search-icon">
                                    ⌕
                                </span>

                                <input
                                    type="text"
                                    placeholder="Search anything..."
                                />

                                <span className="employee-search-shortcut">
                                    ⌘ F
                                </span>

                            </div>


                            {/* Header Links */}

                            <div className="employee-header-links">

                                <span>
                                    Documents
                                </span>

                                <span>
                                    News
                                </span>

                                <span>
                                    Payslip
                                </span>

                                <span>
                                    Report
                                </span>

                            </div>


                            {/* Header Right */}

                            <div className="employee-header-right">

                                <span className="employee-header-icon">
                                    ✉
                                </span>

                                <span className="employee-header-icon">
                                    ♧
                                </span>


                                <div className="employee-user-profile">

                                    <div className="employee-user-avatar">
                                        A
                                    </div>

                                    <span className="employee-dropdown-arrow">
                                        ⌄
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                           PAGE CONTAINER
                        ================================================= */}

                        <div className="employee-page-container">


                            {/* =================================================
                               PAGE HEADER
                            ================================================= */}

                            <div className="employee-page-header">

                                <div>

                                    <h1>
                                        Employee Reports
                                    </h1>

                                    <p>
                                        View and analyze employee information
                                    </p>

                                </div>


                                <div className="employee-page-actions">


                                    {/* PRINT */}

                                    <button
                                        type="button"
                                        className="employee-download-btn"
                                        onClick={handlePrint}
                                    >

                                        <span>
                                            🖨
                                        </span>

                                        Print

                                    </button>


                                    {/* EXPORT */}

                                    <button
                                        type="button"
                                        className="employee-add-btn"
                                        onClick={handleExport}
                                    >

                                        <span>
                                            ⇩
                                        </span>

                                        Export CSV

                                    </button>

                                </div>

                            </div>


                            {/* =================================================
                               SUMMARY CARDS
                            ================================================= */}

                            <div className="report-summary-grid">


                                {/* TOTAL */}

                                <div className="report-summary-card">

                                    <div className="summary-icon total-icon">
                                        👥
                                    </div>

                                    <div>

                                        <p>
                                            Total Employees
                                        </p>

                                        <h2>
                                            {totalEmployees}
                                        </h2>

                                    </div>

                                </div>


                                {/* ACTIVE */}

                                <div className="report-summary-card">

                                    <div className="summary-icon active-icon">
                                        ✓
                                    </div>

                                    <div>

                                        <p>
                                            Active Employees
                                        </p>

                                        <h2>
                                            {activeEmployees}
                                        </h2>

                                    </div>

                                </div>


                                {/* INACTIVE */}

                                <div className="report-summary-card">

                                    <div className="summary-icon inactive-icon">
                                        !
                                    </div>

                                    <div>

                                        <p>
                                            Inactive Employees
                                        </p>

                                        <h2>
                                            {inactiveEmployees}
                                        </h2>

                                    </div>

                                </div>


                                {/* NEW */}

                                <div className="report-summary-card">

                                    <div className="summary-icon new-icon">
                                        +
                                    </div>

                                    <div>

                                        <p>
                                            Employees
                                        </p>

                                        <h2>
                                            {newEmployees}
                                        </h2>

                                    </div>

                                </div>


                            </div>


                            {/* =================================================
                               FILTER SECTION
                            ================================================= */}

                            <div className="employee-filter-section report-filter-section">


                                {/* Search */}

                                <div className="employee-list-search">

                                    <span>
                                        ⌕
                                    </span>

                                    <input
                                        type="text"
                                        placeholder="Search employee"
                                        value={search}
                                        onChange={(e) => {

                                            setSearch(
                                                e.target.value
                                            );

                                            setCurrentPage(1);

                                        }}
                                    />

                                </div>


                                {/* Role */}

                                <select
                                    className="employee-filter-btn report-select"
                                    value={role}
                                    onChange={(e) => {

                                        setRole(
                                            e.target.value
                                        );

                                        setCurrentPage(1);

                                    }}
                                >

                                    <option value="">
                                        All Roles
                                    </option>


                                    {roles.map(
                                        (employeeRole) => (

                                            <option
                                                key={employeeRole}
                                                value={employeeRole}
                                            >
                                                {employeeRole}
                                            </option>

                                        )
                                    )}

                                </select>


                                {/* Status */}

                                <select
                                    className="employee-filter-btn report-select"
                                    value={status}
                                    onChange={(e) => {

                                        setStatus(
                                            e.target.value
                                        );

                                        setCurrentPage(1);

                                    }}
                                >

                                    <option value="">
                                        All Status
                                    </option>

                                    <option value="Active">
                                        Active
                                    </option>

                                    <option value="Inactive">
                                        Inactive
                                    </option>

                                </select>


                                {/* Reset */}

                                <button
                                    type="button"
                                    className="report-reset-btn"
                                    onClick={handleReset}
                                >
                                    Reset
                                </button>

                            </div>


                            {/* =================================================
                               REPORT TABLE
                            ================================================= */}

                            <div className="employee-table-card">


                                {/* TABLE HEADER */}

                                <div className="report-table-header">

                                    <div>

                                        <h3>
                                            Employee Details
                                        </h3>

                                        <p>
                                            Showing{" "}
                                            {filteredEmployees.length}{" "}
                                            employees
                                        </p>

                                    </div>

                                </div>


                                {/* TABLE */}

                                <div className="report-table-responsive">

                                    <table className="employee-list-table employee-report-table">


                                        <thead>

                                            <tr>

                                                <th>
                                                    ID
                                                </th>

                                                <th>
                                                    Employee
                                                </th>

                                                <th>
                                                    Email
                                                </th>

                                                <th>
                                                    Mobile
                                                </th>

                                                <th>
                                                    Joining Date
                                                </th>

                                                <th>
                                                    Status
                                                </th>

                                            </tr>

                                        </thead>


                                        <tbody>


                                            {filteredEmployees.length > 0 ? (

                                                filteredEmployees.map(
                                                    (employee) => {

                                                        const employeeStatus =
                                                            employee.status ||
                                                            "Active";


                                                        return (

                                                            <tr
                                                                key={
                                                                    employee.id
                                                                }
                                                            >


                                                                {/* ID */}

                                                                <td className="employee-id">

                                                                    {employee.id}

                                                                </td>


                                                                {/* EMPLOYEE */}

                                                                <td>

                                                                    <div className="employee-name-wrapper">


                                                                        <div className="employee-avatar">

                                                                            {employee.name
                                                                                ? employee.name
                                                                                    .charAt(0)
                                                                                    .toUpperCase()
                                                                                : "A"
                                                                            }

                                                                        </div>


                                                                        <div>

                                                                            <div className="employee-name">

                                                                                {employee.name ||
                                                                                    "N/A"
                                                                                }

                                                                            </div>

                                                                            <div className="employee-role-small">

                                                                                {employee.role ||
                                                                                    "Employee"
                                                                                }

                                                                            </div>

                                                                        </div>


                                                                    </div>

                                                                </td>


                                                                {/* EMAIL */}

                                                                <td className="employee-email">

                                                                    {employee.email ||
                                                                        "N/A"
                                                                    }

                                                                </td>


                                                                {/* MOBILE */}

                                                                <td>

                                                                    {employee.mobile ||
                                                                        "N/A"
                                                                    }

                                                                </td>


                                                                {/* ROLE */}

                                                                <td>

                                                                    <span className="employee-role-badge">

                                                                        {employee.joiningDate ||
                                                                            "NA"
                                                                        }

                                                                    </span>

                                                                </td>


                                                                {/* STATUS */}

                                                                <td>

                                                                    <span
                                                                        className={
                                                                            employeeStatus ===
                                                                                "Active"

                                                                                ? "employee-status-badge"

                                                                                : "employee-status-badge report-inactive-status"
                                                                        }
                                                                    >

                                                                        {employeeStatus}

                                                                    </span>

                                                                </td>


                                                            </tr>

                                                        );

                                                    }
                                                )

                                            ) : (

                                                <tr>

                                                    <td
                                                        colSpan="6"
                                                        className="employee-no-data"
                                                    >

                                                        No employees found

                                                    </td>

                                                </tr>

                                            )}

                                        </tbody>

                                    </table>

                                </div>


                                {/* =================================================
                                   FOOTER
                                ================================================= */}

                                {filteredEmployees.length > 0 && (

                                    <div className="employee-table-footer">


                                        <span>

                                            Showing{" "}
                                            {filteredEmployees.length}{" "}
                                            employees

                                        </span>


                                        <div className="employee-pagination">


                                            <button
                                                type="button"
                                                disabled={
                                                    currentPage === 1
                                                }
                                                onClick={() =>
                                                    setCurrentPage(
                                                        Math.max(
                                                            1,
                                                            currentPage - 1
                                                        )
                                                    )
                                                }
                                            >
                                                ‹
                                            </button>


                                            <button
                                                type="button"
                                                className="active"
                                            >
                                                {currentPage}
                                            </button>


                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setCurrentPage(
                                                        currentPage + 1
                                                    )
                                                }
                                            >
                                                ›
                                            </button>


                                        </div>

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}


export default EmployeeReports;