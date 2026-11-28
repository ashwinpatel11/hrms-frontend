import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useHistory } from "react-router-dom";
import Sidebar from "../../layouts/Sidebar";
import { getAllReq } from "../../api/employeeService";

import "./LeaveDetailsList.css";

function LeaveRequestList() {

    const [leaveDetails, setLeaveDetails] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [typeFilter, setTypeFilter] = useState("ALL");
    const history = useHistory();

    useEffect(() => {

        getAllReq()
            .then((res) => {
                setLeaveDetails(res.data);
                console.log("leave:", res.data);
            })
            .catch((error) => {
                console.error("Error fetching leave:", error);
            });

    }, []);


    const filteredLeaves = leaveDetails.filter((leave) => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            String(leave.id).includes(searchText) ||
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

    // const handleAction = (leave) => {

    //     history.push("/leaveAction", {
    //         leaveId: leave.id,
            
    //     });
    //     console.log("lv :"+leave.id);

    // };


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

                        {/* PAGE TITLE */}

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


                        {/* INFO MESSAGE */}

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

                            <div className="leave-table-header">

                                <div>

                                    <h2>
                                        Leave Requests
                                    </h2>

                                    <p>
                                        {filteredLeaves.length} records found
                                    </p>

                                </div>

                                <button className="leave-download-button">
                                    ⇩ &nbsp; Download
                                </button>

                            </div>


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

                                            <th>
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredLeaves.length > 0 ? (

                                            filteredLeaves.map((leave) => (

                                                <tr key={leave.id}>
                                                   
                                                    <td className="leave-id">
                                                        {leave.id}
                                                    </td>


                                                    <td className="leave-reason-cell">

                                                        <div className="leave-reason-title">
                                                            {leave.reason || "-"}
                                                        </div>

                                                    </td>


                                                    <td>

                                                        <span className="leave-type-badge">

                                                            {getLeaveTypeLabel(
                                                                leave.leaveType
                                                            )}

                                                        </span>

                                                    </td>


                                                    <td>
                                                        {leave.startDate || "-"}
                                                    </td>


                                                    <td>
                                                        {leave.endDate || "-"}
                                                    </td>


                                                    <td>

                                                        <span className="leave-days-badge">
                                                            {leave.totalDays || 0} Days
                                                        </span>

                                                    </td>


                                                    <td>

                                                        <span
                                                            className={`leave-status-badge ${getStatusClass(
                                                                leave.leaveStatus
                                                            )}`}
                                                        >
                                                            {leave.leaveStatus || "-"}
                                                        </span>

                                                    </td>


                                                    <td>

                                                        <button
                                                            className="leave-action"
                                                            title="Open Leave"
                                                           onClick={() => history.push(`/leaveAction/${leave.id}`)}
                                                        >
                                                            Action
                                                        </button>

                                                    </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>

                                                <td
                                                    colSpan="9"
                                                    className="leave-empty"
                                                >
                                                    No leave details found
                                                </td>

                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>


                            {/* TABLE FOOTER */}

                            <div className="leave-table-footer">

                                <span>
                                    Showing {filteredLeaves.length} of{" "}
                                    {leaveDetails.length} records
                                </span>

                                <div className="leave-pagination">

                                    <button>
                                        ‹
                                    </button>

                                    <button className="leave-page-active">
                                        1
                                    </button>

                                    <button>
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

export default LeaveRequestList;