import React, { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router-dom";

import { getLeave, leaveAction } from "../../api/employeeService";
import Sidebar from "../../layouts/Sidebar";

import "./LeaveApply.css";

function LeaveAction() {

    const history = useHistory();
    const { id } = useParams();

    const [leave, setLeave] = useState({
        id: "",
        reason: "",
        leaveType: "",
        startDate: "",
        endDate: "",
        totalDays: 0,
        leaveStatus: "",
        userName: ""
    });

    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);


    // =========================================
    // GET LEAVE DETAILS
    // =========================================

    useEffect(() => {

        if (!id) {
            alert("Leave request ID not found");
            history.push("/leaveDetailsList");
            return;
        }

        //  setPageLoading(true);

        getLeave(id)
            .then((res) => {
                console.log("Leave Details:", res.data);
                setLeave(res.data);
            })
            .catch((error) => {
                console.error("Get Leave Error:", error);
                alert(error.response?.data || "Unable to get leave details");
                history.push("/leaveDetailsList");

            })
            .finally(() => {
                setPageLoading(false);
            });

    }, [id, history]);


    // =========================================
    // CALCULATE DAYS
    // =========================================

    // const calculateDays = () => {

    //     if (!leave.startDate || !leave.endDate) {
    //         return 0;
    //     }

    //     const start = new Date(leave.startDate);
    //     const end = new Date(leave.endDate);

    //     const diffTime =
    //         end.getTime() - start.getTime();

    //     if (diffTime < 0) {
    //         return 0;
    //     }

    //     return Math.floor(
    //         diffTime / (1000 * 60 * 60 * 24)
    //     ) + 1;
    // };


    // =========================================
    // APPROVE LEAVE
    // =========================================

    const handleApprove = () => {

        if (!leave.id) {
            alert("Leave request not found");
            return;
        }
        if (leave.leaveStatus !== "PENDING") {
            alert("Only pending leave requests can be approved");
            return;
        }

        setLoading(true);
        console.log("Approve Leave ID:", leave.id);

          leaveAction(leave.id,"APPROVED")
             .then(() => {
                 alert("Leave Approved Successfully");
                 history.push("/LeaveRequestList");
             })
             .catch((error) => {
                 console.error(error);
                  alert( error.response?.data ||"Failed to reject leave" );
             })
    };


    // =========================================
    // REJECT LEAVE
    // =========================================

    const handleReject = () => {

       if (!leave || !leave.id) {
        alert("Leave request not found");
        return;
    }

    if (leave.leaveStatus !== "PENDING") {
        alert("Only pending leave requests can be approved");
        return;
    }

       setLoading(true);

        console.log("Reject Leave ID:", leave.id);
 
          leaveAction(leave.id,"REJECTED")
             .then(() => {
                 alert("Leave Rejected Successfully");
                 history.push("/LeaveRequestList");
             })
             .catch((error) => {
                 console.error(error);
                  alert( error.response?.data ||"Failed to reject leave" );
             })
           };


    // =========================================
    // BACK
    // =========================================

    const handleCancel = () => {

        history.push("/LeaveRequestList");

    };


    // =========================================
    // LEAVE TYPE LABEL
    // =========================================

    // const getLeaveTypeLabel = (type) => {

    //     switch (type) {

    //         case "CASUAL_LEAVE":
    //             return "Casual Leave";

    //         case "SICK_LEAVE":
    //             return "Sick Leave";

    //         case "EARNED_LEAVE":
    //             return "Earned Leave";

    //         case "PAID_LEAVE":
    //             return "Paid Leave";

    //         case "UNPAID_LEAVE":
    //             return "Unpaid Leave";

    //         default:
    //             return type || "-";
    //     }
    // };


    // =========================================
    // LOADING
    // =========================================

    if (pageLoading) {

        return (

            <div className="leave-create-page">

                <div className="leave-create-layout">

                    <aside className="leave-create-sidebar">
                        <Sidebar />
                    </aside>

                    <main className="leave-create-main">

                        <div className="leave-create-content">

                            <div className="leave-create-form-card">

                                <h2>
                                    Loading leave details...
                                </h2>

                            </div>

                        </div>

                    </main>

                </div>

            </div>

        );
    }


    // =========================================
    // UI
    // =========================================

    return (

        <div className="leave-create-page">

            <div className="leave-create-layout">


                {/* SIDEBAR */}

                <aside className="leave-create-sidebar">

                    <Sidebar />

                </aside>


                {/* MAIN */}

                <main className="leave-create-main">


                    {/* HEADER */}

                    <header className="leave-create-top-header">

                        <div className="leave-create-global-search">

                            <span className="leave-create-search-icon">
                                ⌕
                            </span>

                            <input
                                type="text"
                                placeholder="Search anything..."
                            />

                            <span className="leave-create-search-shortcut">
                                ⌘ F
                            </span>

                        </div>


                        <nav className="leave-create-header-links">

                            <span>Documents</span>
                            <span>News</span>
                            <span>Payslip</span>
                            <span>Report</span>

                        </nav>


                        <div className="leave-create-header-right">

                            <span className="leave-create-header-icon">
                                ✉
                            </span>

                            <span className="leave-create-header-icon">
                                ♧
                            </span>

                            <div className="leave-create-user-avatar">
                                A
                            </div>

                            <span className="leave-create-arrow">
                                ⌄
                            </span>

                        </div>

                    </header>


                    {/* CONTENT */}

                    <div className="leave-create-content">


                        {/* PAGE TITLE */}

                        <div className="leave-create-page-title">

                            <div>

                                <h1>
                                    Leave Action
                                </h1>

                                <p>
                                    Review and take action on leave request
                                </p>

                            </div>


                            <button
                                type="button"
                                className="leave-create-back-button"
                                onClick={handleCancel}
                            >
                                ← Back to Leave Details
                            </button>

                        </div>


                        {/* INFO */}

                        <div className="leave-create-info-box">

                            <span className="leave-create-info-icon">
                                i
                            </span>

                            <span>
                                Review the leave request details before approving or rejecting it.
                            </span>

                        </div>


                        {/* FORM CARD */}

                        <div className="leave-create-form-card">


                            <div className="leave-create-form-header">

                                <div>

                                    <h2>
                                        Leave Request
                                    </h2>

                                    <p>
                                        Review employee leave request details.
                                    </p>

                                </div>

                            </div>


                            <form
                                className="leave-create-form"
                                onSubmit={(e) => e.preventDefault()}
                            >


                                {/* Leave ID */}

                                <div className="leave-create-date-row">


                                    {/* Start Date */}

                                    <div className="leave-create-field">

                                        <label>
                                            Leave Request Id
                                        </label>

                                        <div className="leave-create-days-box">

                                            <strong>
                                                {leave.id}
                                            </strong>


                                        </div>

                                    </div>


                                    {/* End Date */}

                                    <div className="leave-create-field">

                                        <label>
                                            User Name
                                        </label>

                                        <div className="leave-create-days-box">

                                            <strong>
                                                {leave.userName}
                                            </strong>


                                        </div>

                                    </div>


                                    {/* Number Days */}

                                    <div className="leave-create-field">

                                        <label>
                                            Leave Type
                                        </label>

                                        <div className="leave-create-days-box">

                                            <strong>
                                                {leave.leaveType}
                                            </strong>


                                        </div>

                                    </div>

                                </div>




                                {/* DATE ROW */}

                                <div className="leave-create-date-row">


                                    {/* Start Date */}

                                    <div className="leave-create-field">

                                        <label>
                                            Start Date
                                        </label>

                                        <input
                                            type="date"
                                            value={leave.startDate}
                                            disabled
                                        />

                                    </div>


                                    {/* End Date */}

                                    <div className="leave-create-field">

                                        <label>
                                            End Date
                                        </label>

                                        <input
                                            type="date"
                                            value={leave.endDate}
                                            disabled
                                        />

                                    </div>


                                    {/* Number Days */}

                                    <div className="leave-create-field">

                                        <label>
                                            Number of Days
                                        </label>

                                        <div className="leave-create-days-box">

                                            <strong>
                                                {leave.totalDays}
                                            </strong>

                                            <span>
                                                {(leave.totalDays)}
                                            </span>

                                        </div>

                                    </div>

                                </div>


                                {/* Reason */}

                                <div className="leave-create-field">

                                    <label>
                                        Reason
                                    </label>

                                    <textarea
                                        value={leave.reason}
                                        disabled
                                        rows="3"
                                    />

                                </div>


                                {/* Current Status */}

                                <div className="leave-create-field">

                                    <label>
                                        Current Status
                                    </label>

                                    <input
                                        type="text"
                                        value={leave.leaveStatus}
                                        disabled
                                    />

                                </div>


                                {/* ACTION BUTTONS */}

                                <div className="leave-create-form-actions">

                                    <button
                                        type="button"
                                        className="leave-create-cancel-button"
                                        onClick={handleCancel}
                                        disabled={loading}
                                    >
                                        Cancel
                                    </button>


                                    <button
                                        type="button"
                                        className="leave-create-cancel-button"
                                        onClick={handleReject}
                                        disabled={
                                            loading ||
                                            leave.leaveStatus !== "PENDING"
                                        }
                                        style={{
                                            color: "#dc3545",
                                            borderColor: "#dc3545"
                                        }}
                                    >
                                        Reject
                                    </button>


                                    <button
                                        type="button"
                                        className="leave-create-submit-button"
                                        onClick={handleApprove}
                                        disabled={
                                            loading ||
                                            leave.leaveStatus !== "PENDING"
                                        }
                                    >
                                        {loading
                                            ? "Processing..."
                                            : "Approve Leave"
                                        }
                                    </button>

                                </div>

                            </form>

                        </div>


                        {/* NOTE */}

                        <div className="leave-create-note">

                            <span>
                                ●
                            </span>

                            Only pending leave requests can be approved or rejected.

                        </div>


                    </div>

                </main>

            </div>

        </div>

    );
}

export default LeaveAction;