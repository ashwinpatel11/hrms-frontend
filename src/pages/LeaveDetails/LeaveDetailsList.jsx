import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Sidebar from "../../layouts/Sidebar";
import { getAllLeave } from "../../api/employeeService";

import "./LeaveDetailsList.css";

function LeaveDetailsList() {

    const [leaveDetails, setLeaveDetails] = useState([]);
    const [leaveBalance, setLeaveBalance] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [typeFilter, setTypeFilter] = useState("ALL");

    useEffect(() => {

        getAllLeave()
            .then((res) => {

                console.log("Leave API Response:", res.data);

                // Leave list
                setLeaveDetails(res.data.leaveDtoList || []);

                // Leave balance
                setLeaveBalance(res.data.leaveBalance || 0);

            })
            .catch((error) => {
                console.error("Error fetching leave:", error);
            });

    }, []);


    // ================= FILTER =================

    const filteredLeaves = leaveDetails.filter((leave) => {

        

        const searchText = search.toLowerCase();

        const matchesSearch =
            String(leave.id || "").includes(searchText) ||
            (leave.reason || "").toLowerCase().includes(searchText) ||
            (leave.leaveType || "").toLowerCase().includes(searchText);

        const matchesStatus =
            statusFilter === "ALL" ||
            leave.leaveStatus === statusFilter;

        const matchesType =
            typeFilter === "ALL" ||
            leave.leaveType === typeFilter;

        return matchesSearch && matchesStatus && matchesType;
    });


    // ================= PAGINATION =================

const totalPages = Math.ceil(filteredLeaves.length / rowsPerPage);

const indexOfLastRow = currentPage * rowsPerPage;
const indexOfFirstRow = indexOfLastRow - rowsPerPage;

const currentLeaves = filteredLeaves.slice(
    indexOfFirstRow,
    indexOfLastRow
);

const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
        setCurrentPage(page);
    }
};

const handleRowsPerPageChange = (e) => {
    setRowsPerPage(Number(e.target.value));
    setCurrentPage(1);
};

// Search/filter change hone par first page
useEffect(() => {
    setCurrentPage(1);
}, [search, statusFilter, typeFilter]);
    // ================= LEAVE TYPE =================

    const getLeaveTypeLabel = (type) => {

        switch (type) {

            case "CASUAL_LEAVE":
                return "Casual Leave";

            case "SICK_LEAVE":
                return "Sick Leave";

            case "EARNED_LEAVE":
                return "Earned Leave";

            case "PAID_LEAVE":
                return "Paid Leave";

            case "UNPAID_LEAVE":
                return "Unpaid Leave";

            default:
                return type || "-";
        }
    };


    // ================= STATUS CLASS =================

    const getStatusClass = (status) => {

        switch (status) {

            case "APPROVED":
                return "leave-status-approved";

            case "REJECTED":
                return "leave-status-rejected";

            case "PENDING":
                return "leave-status-pending";

            case "CANCELLED":
                return "leave-status-cancelled";

            default:
                return "leave-status-default";
        }
    };


    // ================= STATUS LABEL =================

    const getStatusLabel = (status) => {

        switch (status) {

            case "APPROVED":
                return "Approved";

            case "REJECTED":
                return "Rejected";

            case "PENDING":
                return "Pending";

            case "CANCELLED":
                return "Cancelled";

            default:
                return status || "-";
        }
    };


    return (

        <div className="leave-dashboard">

            <div className="leave-dashboard-row">


                {/* ================= SIDEBAR ================= */}

                <aside className="leave-sidebar">

                    <Sidebar />

                </aside>


                {/* ================= MAIN ================= */}

                <main className="leave-main">


                    {/* ================= TOP HEADER ================= */}

                    <header className="leave-top-header">

                        <div className="leave-global-search">

                            <span className="leave-search-icon">
                                ⌕
                            </span>

                            <input
                                type="text"
                                placeholder="Search anything..."
                            />

                            <span className="leave-search-shortcut">
                                ⌘ F
                            </span>

                        </div>


                        <nav className="leave-header-links">

                            <span>Documents</span>
                            <span>News</span>
                            <span>Payslip</span>
                            <span>Report</span>

                        </nav>


                        <div className="leave-header-right">

                            <span className="leave-header-icon">
                                ✉
                            </span>

                            <span className="leave-header-icon">
                                ♧
                            </span>

                            <div className="leave-user-avatar">
                                A
                            </div>

                            <span className="leave-arrow">
                                ⌄
                            </span>

                        </div>

                    </header>


                    {/* ================= CONTENT ================= */}

                    <div className="leave-content">


                        {/* ================= PAGE TITLE ================= */}

                        <div className="leave-page-title">

                            <div>

                                <h1>
                                    Leave Details
                                </h1>

                                <p>
                                    Manage and review employee leave requests
                                </p>

                            </div>


                            <Link
                                to="/leave"
                                className="leave-apply-button"
                            >

                                <span>＋</span>

                                Apply for Leave

                            </Link>

                        </div>


                        {/* ================= LEAVE SUMMARY ================= */}

                        <div className="leave-summary-container">


                            {/* Leave Balance */}

                            <div className="leave-balance-card">

                                <div className="leave-balance-icon">
                                    📅
                                </div>

                                <div className="leave-balance-content">

                                    <p>
                                        Available Leave Balance
                                    </p>

                                    <h2>
                                        {leaveBalance} Days
                                    </h2>

                                </div>

                            </div>


                            {/* Total Records */}

                            <div className="leave-balance-card">

                                <div className="leave-balance-icon">
                                    📋
                                </div>

                                <div className="leave-balance-content">

                                    <p>
                                        Total Leave Records
                                    </p>

                                    <h2>
                                        {leaveDetails.length}
                                    </h2>

                                </div>

                            </div>


                            {/* Approved */}

                            <div className="leave-balance-card">

                                <div className="leave-balance-icon">
                                    ✓
                                </div>

                                <div className="leave-balance-content">

                                    <p>
                                        Approved Leaves
                                    </p>

                                    <h2>
                                        {
                                            leaveDetails.filter(
                                                (leave) =>
                                                    leave.leaveStatus === "APPROVED"
                                            ).length
                                        }
                                    </h2>

                                </div>

                            </div>


                            {/* Pending */}

                            <div className="leave-balance-card">

                                <div className="leave-balance-icon">
                                    ⏳
                                </div>

                                <div className="leave-balance-content">

                                    <p>
                                        Pending Leaves
                                    </p>

                                    <h2>
                                        {
                                            leaveDetails.filter(
                                                (leave) =>
                                                    leave.leaveStatus === "PENDING"
                                            ).length
                                        }
                                    </h2>

                                </div>

                            </div>

                        </div>


                        {/* ================= INFO MESSAGE ================= */}

                        <div className="leave-info-box">

                            <span className="leave-info-icon">
                                i
                            </span>

                            <span>
                                Review employee leave requests and their current status.
                            </span>

                        </div>


                        {/* ================= FILTERS ================= */}

                        <div className="leave-filter-card">


                            {/* Search */}

                            <div className="leave-filter-search">

                                <span>
                                    ⌕
                                </span>

                                <input
                                    type="text"
                                    placeholder="Search leave..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                            </div>


                            {/* Leave Type */}

                            <div className="leave-filter-select">

                                <select
                                    value={typeFilter}
                                    onChange={(e) =>
                                        setTypeFilter(e.target.value)
                                    }
                                >

                                    <option value="ALL">
                                        All Leave Types
                                    </option>

                                    <option value="CASUAL_LEAVE">
                                        Casual Leave
                                    </option>

                                    <option value="SICK_LEAVE">
                                        Sick Leave
                                    </option>

                                    <option value="EARNED_LEAVE">
                                        Earned Leave
                                    </option>

                                    <option value="PAID_LEAVE">
                                        Paid Leave
                                    </option>

                                    <option value="UNPAID_LEAVE">
                                        Unpaid Leave
                                    </option>

                                </select>

                            </div>


                            {/* Status */}

                            <div className="leave-filter-select">

                                <select
                                    value={statusFilter}
                                    onChange={(e) =>
                                        setStatusFilter(e.target.value)
                                    }
                                >

                                    <option value="ALL">
                                        All Status
                                    </option>

                                    <option value="PENDING">
                                        Pending
                                    </option>

                                    <option value="APPROVED">
                                        Approved
                                    </option>

                                    <option value="REJECTED">
                                        Rejected
                                    </option>

                                    <option value="CANCELLED">
                                        Cancelled
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* ================= TABLE ================= */}

                        <div className="leave-table-card">


                            {/* Table Header */}

                            <div className="leave-table-header">

                                <div>

                                    <h2>
                                        Leave Details
                                    </h2>

                                    <p>
                                        {filteredLeaves.length} records found
                                    </p>

                                </div>


                                <button className="leave-download-button">

                                    ⇩ &nbsp; Download

                                </button>

                            </div>


                            {/* Table */}

                            <div className="leave-table-scroll">

                                <table className="leave-details-table">


                                    <thead>

                                        <tr>

                                            <th>
                                                ID
                                            </th>

                                            <th>
                                                Leave Reason
                                            </th>

                                            <th>
                                                Leave Type
                                            </th>

                                            <th>
                                                Start Date
                                            </th>

                                            <th>
                                                End Date
                                            </th>

                                            <th>
                                                Total Days
                                            </th>

                                            <th>
                                                Status
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredLeaves.length > 0 ? (

                                          currentLeaves.map((leave) => (

                                                <tr key={leave.id}>


                                                    {/* ID */}

                                                    <td className="leave-id">

                                                        {leave.id}

                                                    </td>


                                                    {/* Reason */}

                                                    <td className="leave-reason-cell">

                                                        <div className="leave-reason-title">

                                                            {leave.reason || "-"}

                                                        </div>

                                                    </td>


                                                    {/* Type */}

                                                    <td>

                                                        <span className="leave-type-badge">

                                                            {getLeaveTypeLabel(
                                                                leave.leaveType
                                                            )}

                                                        </span>

                                                    </td>


                                                    {/* Start Date */}

                                                    <td>

                                                        {leave.startDate || "-"}

                                                    </td>


                                                    {/* End Date */}

                                                    <td>

                                                        {leave.endDate || "-"}

                                                    </td>


                                                    {/* Total Days */}

                                                    <td>

                                                        <span className="leave-days-badge">

                                                            {leave.leaveDays || 0} Days

                                                        </span>

                                                    </td>


                                                    {/* Status */}

                                                    <td>

                                                        <span
                                                            className={`leave-status-badge ${getStatusClass(
                                                                leave.leaveStatus
                                                            )}`}
                                                        >

                                                            {getStatusLabel(
                                                                leave.leaveStatus
                                                            )}

                                                        </span>

                                                    </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="7"
                                                    className="leave-empty"
                                                >

                                                    No leave details found

                                                </td>

                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>


                            {/* ================= TABLE FOOTER ================= */}

                          <div className="leave-table-footer">

    <div className="leave-footer-left">

        <span className="leave-showing-text">
            Showing{" "}
            <strong>
                {filteredLeaves.length === 0
                    ? 0
                    : indexOfFirstRow + 1}
            </strong>
            {" "}to{" "}
            <strong>
                {Math.min(indexOfLastRow, filteredLeaves.length)}
            </strong>
            {" "}of{" "}
            <strong>
                {filteredLeaves.length}
            </strong>
            {" "}records
        </span>

        <div className="leave-rows-per-page">

            <span>Rows per page:</span>

            <select
                value={rowsPerPage}
                onChange={handleRowsPerPageChange}
            >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
            </select>

        </div>

    </div>


    <div className="leave-pagination">

        <button
            className="leave-pagination-arrow"
            disabled={currentPage === 1}
            onClick={() =>
                handlePageChange(currentPage - 1)
            }
        >
            ‹
        </button>


        {Array.from(
            { length: totalPages },
            (_, index) => index + 1
        ).map((page) => (

            <button
                key={page}
                className={
                    currentPage === page
                        ? "leave-page-active"
                        : ""
                }
                onClick={() =>
                    handlePageChange(page)
                }
            >
                {page}
            </button>

        ))}


        <button
            className="leave-pagination-arrow"
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() =>
                handlePageChange(currentPage + 1)
            }
        >
            ›
        </button>

    </div>

</div>
                        </div>

                    </div>

                </main>

            </div>

        </div>

    );
}

export default LeaveDetailsList;