import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../layouts/Sidebar";
import { getAllRoles } from "../../api/employeeService";

import "./RoleList.css";

function RoleList() {

    const [roles, setRoles] = useState([]);

    const handleRemoveRole = (roleId) => {

        setRoles((prevRoles) => prevRoles.filter((role) => role.id !== roleId));

    };

    useEffect(() => {

        getAllRoles()
            .then((res) => {

                console.log("Role API Response:", res.data);

                if (Array.isArray(res.data)) {
                    setRoles(res.data);
                } else if (Array.isArray(res.data.data)) {
                    setRoles(res.data.data);
                } else if (Array.isArray(res.data.content)) {
                    setRoles(res.data.content);
                } else {
                    setRoles([]);
                }

            })
            .catch((error) => {

                console.error("Error fetching roles:", error);

                setRoles([]);

            });

    }, []);


    return (

        <div className="container-fluid role-page">

            <div className="row role-page-row">


                {/* =========================
                    Sidebar
                ========================= */}

                <div className="col-md-2 p-0 role-sidebar">

                    <Sidebar />

                </div>


                {/* =========================
                    Main Content
                ========================= */}

                <div className="col-md-10 p-0 role-main">

                    <div className="role-content">


                        {/* =========================
                            Top Header
                        ========================= */}

                        <div className="role-top-header">


                            {/* Search */}

                            <div className="role-top-search">

                                <span className="role-search-icon">
                                    ⌕
                                </span>

                                <input
                                    type="text"
                                    placeholder="Search anything..."
                                />

                                <span className="role-search-shortcut">
                                    ⌘ F
                                </span>

                            </div>


                            {/* Header Links */}

                            <div className="role-header-links">

                                <span>Documents</span>

                                <span>News</span>

                                <span>Payslip</span>

                                <span>Report</span>

                            </div>


                            {/* Header Right */}

                            <div className="role-header-right">

                                <span className="role-header-icon">
                                    ✉
                                </span>

                                <span className="role-header-icon">
                                    ♧
                                </span>


                                <div className="role-user-profile">

                                    <div className="role-user-avatar">
                                        A
                                    </div>

                                    <span className="role-dropdown-arrow">
                                        ⌄
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* =========================
                            Page Container
                        ========================= */}

                        <div className="role-page-container">


                            {/* =========================
                                Page Header
                            ========================= */}

                            <div className="role-page-header">

                                <div>

                                    <h1>
                                        Roles
                                    </h1>

                                    <p>
                                        Manage system roles
                                    </p>

                                </div>


                                <div className="role-page-actions">

                                    <button
                                        className="role-download-btn"
                                    >

                                        <span>
                                            ⇩
                                        </span>

                                        Download

                                    </button>


                                    <Link
                                        to="/role/create"
                                        className="role-add-btn"
                                    >

                                        <span>
                                            ＋
                                        </span>

                                        Create Role

                                    </Link>

                                </div>

                            </div>


                            {/* =========================
                                Search + Filters
                            ========================= */}

                            <div className="role-filter-section">


                                {/* Role Search */}

                                <div className="role-list-search">

                                    <span>
                                        ⌕
                                    </span>

                                    <input
                                        type="text"
                                        placeholder="Search role"
                                    />

                                </div>


                                {/* Grade Filter */}

                                <button className="role-filter-btn">

                                    <span>
                                        All Grades
                                    </span>

                                    <span>
                                        ⌄
                                    </span>

                                </button>


                                {/* Status Filter */}

                                <button className="role-filter-btn">

                                    <span>
                                        All Status
                                    </span>

                                    <span>
                                        ⌄
                                    </span>

                                </button>

                            </div>


                            {/* =========================
                                Role Table
                            ========================= */}

                            <div className="role-table-card">

                                <table className="role-list-table">

                                    <thead>

                                        <tr>

                                            <th className="role-check-column">
                                                <input type="checkbox" />
                                            </th>

                                            <th>
                                                ID
                                            </th>

                                            <th>
                                                Role
                                            </th>

                                            <th>
                                                Role Code
                                            </th>

                                            <th>
                                                Description
                                            </th>

                                            <th>
                                                Status
                                            </th>

                                            <th>
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {roles.length > 0 ? (

                                            roles.map((role) => (

                                                <tr key={role.id} className="role-list-row">


                                                    {/* Checkbox */}

                                                    <td>

                                                        <input
                                                            type="checkbox"
                                                        />

                                                    </td>


                                                    {/* ID */}

                                                    <td className="role-id">

                                                        {role.id}

                                                    </td>


                                                    {/* Role */}

                                                    <td>

                                                        <div className="role-name-wrapper">

                                                            <div className="role-avatar">

                                                                {role.name
                                                                    ? role.name.charAt(0).toUpperCase()
                                                                    : "R"
                                                                }

                                                            </div>


                                                            <div>

                                                                <div className="role-name">

                                                                    {role.name || "Role"}

                                                                </div>


                                                                <div className="role-small-text">

                                                                    System Role

                                                                </div>

                                                            </div>

                                                        </div>

                                                    </td>


                                                    {/* Role Code */}

                                                    <td>

                                                        <span className="role-code-badge">

                                                            {role.grade || "-"}

                                                        </span>

                                                    </td>


                                                    {/* Description */}

                                                    <td className="role-description">

                                                        {role.description || "-"}

                                                    </td>


                                                    {/* Status */}

                                                    <td>

                                                        <span className="role-status-badge">

                                                            Active

                                                        </span>

                                                    </td>


                                                    {/* Action */}

                                                    <td className="role-action-cell">

                                                        <div className="role-action-group">

                                                            <Link
                                                                to={`/role/edit/${role.id}`}
                                                                className="role-action-btn role-edit-btn"
                                                            >
                                                                ⋮
                                                            </Link>

                                                            <button
                                                                type="button"
                                                                className="role-close-btn"
                                                                onClick={() => handleRemoveRole(role.id)}
                                                                aria-label={`Remove ${role.name || "role"}`}
                                                            >
                                                                ×
                                                            </button>

                                                        </div>

                                                    </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="7"
                                                    className="role-no-data"
                                                >
                                                    No roles found
                                                </td>

                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>


                            {/* =========================
                                Table Footer
                            ========================= */}

                            {roles.length > 0 && (

                                <div className="role-table-footer">

                                    <span>

                                        Showing {roles.length} roles

                                    </span>


                                    <div className="role-pagination">

                                        <button>
                                            ‹
                                        </button>

                                        <button className="active">
                                            1
                                        </button>

                                        <button>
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

    );

}

export default RoleList;