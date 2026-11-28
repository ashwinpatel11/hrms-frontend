import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../layouts/Sidebar";
import { getAllCompanies } from "../../api/employeeService";
import "./CompanyList.css";

function CompanyList() {

    const [companies, setCompanies] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 5;

    const totalPages = Math.max(1, Math.ceil(companies.length / pageSize));
    const startIndex = (currentPage - 1) * pageSize;
    const paginatedCompanies = companies.slice(startIndex, startIndex + pageSize);

    useEffect(() => {

        getAllCompanies()
            .then((res) => {

                setCompanies(res.data || []);
                setCurrentPage(1);

                console.log("Companies:", res.data);

            })
            .catch((error) => {

                console.error(
                    "Error fetching companies:",
                    error
                );

            });

    }, []);

    useEffect(() => {

        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }

    }, [currentPage, totalPages]);

    const handlePageChange = (page) => {

        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }

    };

    return (

        <div className="container-fluid company-page">

            <div className="row company-page-row">


                {/* =========================
                    SIDEBAR
                ========================= */}

                <div className="col-md-2 p-0 company-sidebar">

                    <Sidebar />

                </div>


                {/* =========================
                    MAIN CONTENT
                ========================= */}

                <div className="col-md-10 p-0 company-main">

                    <div className="company-content">


                        {/* =========================
                            TOP HEADER
                        ========================= */}

                        <div className="company-top-header">


                            {/* Search */}

                            <div className="company-top-search">

                                <span className="company-search-icon">
                                    ⌕
                                </span>

                                <input
                                    type="text"
                                    placeholder="Search anything..."
                                />

                                <span className="company-search-shortcut">
                                    ⌘ F
                                </span>

                            </div>


                            {/* Header Links */}

                            <div className="company-header-links">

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

                            <div className="company-header-right">

                                <span className="company-header-icon">
                                    ✉
                                </span>

                                <span className="company-header-icon">
                                    ♧
                                </span>


                                <div className="company-user-profile">

                                    <div className="company-user-avatar">
                                        A
                                    </div>

                                    <span className="company-dropdown-arrow">
                                        ⌄
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* =========================
                            PAGE CONTAINER
                        ========================= */}

                        <div className="company-page-container">


                            {/* =========================
                                PAGE HEADER
                            ========================= */}

                            <div className="company-page-header">

                                <div>

                                    <h1>
                                        Companies
                                    </h1>

                                    <p>
                                        Manage your Companies
                                    </p>

                                </div>


                                <div className="company-page-actions">


                                    {/* Download */}

                                    <button
                                        className="company-download-btn"
                                    >

                                        <span>
                                            ⇩
                                        </span>

                                        Download

                                    </button>


                                    {/* Add New */}

                                    <Link
                                        to="/company/add"
                                        className="company-add-btn"
                                    >

                                        <span>
                                            ＋
                                        </span>

                                        Add New

                                    </Link>

                                </div>

                            </div>


                            {/* =========================
                                SEARCH + FILTERS
                            ========================= */}

                            <div className="company-filter-section">


                                {/* Company Search */}

                                <div className="company-list-search">

                                    <span>
                                        ⌕
                                    </span>

                                    <input
                                        type="text"
                                        placeholder="Search company"
                                    />

                                </div>


                                {/* Company Type */}

                                <button className="company-filter-btn">

                                    <span>
                                        All Company Types
                                    </span>

                                    <span>
                                        ⌄
                                    </span>

                                </button>


                                {/* Status */}

                                <button className="company-filter-btn">

                                    <span>
                                        All Status
                                    </span>

                                    <span>
                                        ⌄
                                    </span>

                                </button>

                            </div>


                            {/* =========================
                                COMPANY TABLE
                            ========================= */}

                            <div className="company-table-card">

                                <table className="company-list-table">

                                    <thead>

                                        <tr>
                                            <th>
                                                ID
                                            </th>

                                            <th>
                                                Company
                                            </th>

                                            <th>
                                                Company Code
                                            </th>

                                            <th>
                                                Company Type
                                            </th>

                                            <th>
                                                Registration No
                                            </th>

                                            <th>
                                                Contact Person
                                            </th>

                                            <th>
                                                Email
                                            </th>

                                            <th>
                                                Mobile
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

                                        {paginatedCompanies.length > 0 ? (

                                            paginatedCompanies.map((company) => (

                                                <tr key={company.id}>
                                                    {/* ID */}

                                                    <td className="company-id">

                                                        {company.id}

                                                    </td>


                                                    {/* Company */}

                                                    <td>

                                                        <div className="company-name-wrapper">


                                                            <div className="company-avatar">

                                                                {company.companyName
                                                                    ? company.companyName
                                                                        .charAt(0)
                                                                        .toUpperCase()
                                                                    : "C"
                                                                }

                                                            </div>


                                                            <div>

                                                                <div className="company-name">

                                                                    {company.companyName}

                                                                </div>


                                                                <div className="company-code-small">

                                                                    {company.companyCode ||
                                                                        "Company"
                                                                    }

                                                                </div>

                                                            </div>

                                                        </div>

                                                    </td>


                                                    {/* Company Code */}

                                                    <td className="company-code">

                                                        {company.companyCode}

                                                    </td>


                                                    {/* Company Type */}

                                                    <td>

                                                        <span className="company-type-badge">

                                                            {company.companyType}

                                                        </span>

                                                    </td>


                                                    {/* Registration No */}

                                                    <td>

                                                        {company.registrationNo}

                                                    </td>


                                                    {/* Contact Person */}

                                                    <td>

                                                        {company.contactPerson}

                                                    </td>


                                                    {/* Email */}

                                                    <td className="company-email">

                                                        {company.email}

                                                    </td>


                                                    {/* Mobile */}

                                                    <td>

                                                        {company.mobileNo}

                                                    </td>


                                                    {/* Status */}

                                                    <td>

                                                        <span className="company-status-badge">

                                                            Active

                                                        </span>

                                                    </td>


                                                    {/* Action */}

                                                    <td>

                                                        <Link
                                                            to={`/company/edit/${company.id}`}
                                                            className="company-action-btn"
                                                            title="Edit Company"
                                                        >

                                                            ⋮

                                                        </Link>

                                                    </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="11"
                                                    className="company-no-data"
                                                >

                                                    No companies found

                                                </td>

                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>


                            {/* =========================
                                TABLE FOOTER
                            ========================= */}

                            {companies.length > 0 && (

                                <div className="company-table-footer">

                                    <span>

                                        Showing {Math.min((currentPage - 1) * pageSize + 1, companies.length)}-{Math.min(currentPage * pageSize, companies.length)} of {companies.length} companies

                                    </span>


                                    <div className="company-pagination">

                                        <button
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            type="button"
                                        >
                                            ‹
                                        </button>

                                        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (

                                            <button
                                                key={page}
                                                className={page === currentPage ? "active" : ""}
                                                onClick={() => handlePageChange(page)}
                                                type="button"
                                            >
                                                {page}
                                            </button>

                                        ))}

                                        <button
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            type="button"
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

    );

}

export default CompanyList;