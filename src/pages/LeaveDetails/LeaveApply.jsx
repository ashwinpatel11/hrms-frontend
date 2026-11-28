import React, { useState } from "react";
import { useHistory } from "react-router-dom";

import Sidebar from "../../layouts/Sidebar";
import { applyLeave } from "../../api/employeeService";

import "./LeaveApply.css";

const LeaveCreate = () => {

    const history = useHistory();

    const [leave, setLeave] = useState({
        leaveType: "",
        startDate: "",
        endDate: "",
        reason: "",
    });

    const [loading, setLoading] = useState(false);


    // =========================================
    // HANDLE CHANGE
    // =========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setLeave((prevLeave) => ({
            ...prevLeave,
            [name]: value
        }));
    };


    // =========================================
    // CALCULATE DAYS
    // =========================================

    const calculateDays = () => {

        if (!leave.startDate || !leave.endDate) {
            return 0;
        }

        const start = new Date(leave.startDate);
        const end = new Date(leave.endDate);

        const diffTime = end.getTime() - start.getTime();

        if (diffTime < 0) {
            return 0;
        }

        return Math.floor(
            diffTime / (1000 * 60 * 60 * 24)
        ) + 1;
    };


    // =========================================
    // APPLY LEAVE
    // =========================================

    const handleSubmit = (e) => {

        e.preventDefault();

        if (leave.startDate > leave.endDate) {
            alert("End date cannot be before start date");
            return;
        }

        setLoading(true);

        const request = {
            leaveType: leave.leaveType,
            startDate: leave.startDate,
            endDate: leave.endDate,
            reason: leave.reason
        };

        console.log("Leave Request:", request);

        applyLeave(request)
            .then((response) => {

                console.log(
                    "Leave Response:",
                    response.data
                );

                alert("Leave Applied Successfully");

                history.push("/leaveDetailsList");

            })
            .catch((error) => {

                console.log(
                    "Status:",
                    error.response?.status
                );

                console.log(
                    "Response:",
                    error.response?.data
                );

                alert(
                    error.response?.data ||
                    "Failed to apply leave"
                );

            })
            .finally(() => {

                setLoading(false);

            });
    };


    // =========================================
    // CANCEL
    // =========================================

    const handleCancel = () => {
        history.push("/leaveDetailsList");
    };


    return (

        <div className="leave-create-page">

            <div className="leave-create-layout">


                {/* =====================================
                    SIDEBAR
                ===================================== */}

                <aside className="leave-create-sidebar">

                    <Sidebar />

                </aside>


                {/* =====================================
                    MAIN
                ===================================== */}

                <main className="leave-create-main">


                    {/* =====================================
                        TOP HEADER
                    ===================================== */}

                    <header className="leave-create-top-header">


                        {/* Search */}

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


                        {/* Links */}

                        <nav className="leave-create-header-links">

                            <span>Documents</span>

                            <span>News</span>

                            <span>Payslip</span>

                            <span>Report</span>

                        </nav>


                        {/* Right */}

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


                    {/* =====================================
                        CONTENT
                    ===================================== */}

                    <div className="leave-create-content">


                        {/* =====================================
                            PAGE TITLE
                        ===================================== */}

                        <div className="leave-create-page-title">

                            <div>

                                <h1>
                                    Apply Leave
                                </h1>

                                <p>
                                    Submit a new leave request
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


                        {/* =====================================
                            INFO BOX
                        ===================================== */}

                        <div className="leave-create-info-box">

                            <span className="leave-create-info-icon">
                                i
                            </span>

                            <span>
                                Please provide the leave type, dates and reason for your leave request.
                            </span>

                        </div>


                        {/* =====================================
                            FORM CARD
                        ===================================== */}

                        <div className="leave-create-form-card">


                            {/* Form Header */}

                            <div className="leave-create-form-header">

                                <div>

                                    <h2>
                                        Leave Request
                                    </h2>

                                    <p>
                                        Fill in the details below to apply for leave.
                                    </p>

                                </div>

                            </div>


                            <form
                                onSubmit={handleSubmit}
                                className="leave-create-form"
                            >


                                {/* =================================
                                    LEAVE TYPE
                                ================================= */}

                                <div className="leave-create-field">

                                    <label>
                                        Leave Type
                                        <span>*</span>
                                    </label>

                                    <select
                                        name="leaveType"
                                        value={leave.leaveType}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select Leave Type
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


                                {/* =================================
                                    DATE ROW
                                ================================= */}

                                <div className="leave-create-date-row">


                                    {/* Start Date */}

                                    <div className="leave-create-field">

                                        <label>
                                            Start Date
                                            <span>*</span>
                                        </label>

                                        <div className="leave-create-date-input">

                                            <input
                                                type="date"
                                                name="startDate"
                                                value={leave.startDate}
                                                onChange={handleChange}
                                                required
                                            />

                                        </div>

                                    </div>


                                    {/* End Date */}

                                    <div className="leave-create-field">

                                        <label>
                                            End Date
                                            <span>*</span>
                                        </label>

                                        <div className="leave-create-date-input">

                                            <input
                                                type="date"
                                                name="endDate"
                                                value={leave.endDate}
                                                onChange={handleChange}
                                                min={leave.startDate}
                                                required
                                            />

                                        </div>

                                    </div>


                                    {/* Number of Days */}

                                    <div className="leave-create-field">

                                        <label>
                                            Number of Days
                                        </label>

                                        <div className="leave-create-days-box">

                                            <strong>
                                                {calculateDays()}
                                            </strong>

                                            <span>
                                                {calculateDays() === 1
                                                    ? "Day"
                                                    : "Days"}
                                            </span>

                                        </div>

                                    </div>

                                </div>


                                {/* =================================
                                    REASON
                                ================================= */}

                                <div className="leave-create-field">

                                    <label>
                                        Reason
                                        <span>*</span>
                                    </label>

                                    <textarea
                                        name="reason"
                                        value={leave.reason}
                                        onChange={handleChange}
                                        placeholder="Enter reason for leave..."
                                        rows="5"
                                        required
                                    />

                                    <small>
                                        Please provide a brief reason for your leave request.
                                    </small>

                                </div>


                                {/* =================================
                                    ACTION BUTTONS
                                ================================= */}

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
                                        type="submit"
                                        className="leave-create-submit-button"
                                        disabled={loading}
                                    >

                                        {loading
                                            ? "Applying..."
                                            : "Apply Leave"
                                        }

                                    </button>

                                </div>

                            </form>

                        </div>


                        {/* =====================================
                            BOTTOM NOTE
                        ===================================== */}

                        <div className="leave-create-note">

                            <span>
                                ●
                            </span>

                            Your leave request will be submitted for approval after you click "Apply Leave".

                        </div>


                    </div>

                </main>

            </div>

        </div>

    );
};

export default LeaveCreate;