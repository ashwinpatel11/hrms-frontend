import React, { useEffect, useState } from "react";
import Sidebar from "../../layouts/Sidebar";
import "./Dashboard.css";
import { getEmployeeCount } from "../../api/dashboardService";

/* ================= ICONS (sirf design ke liye) ================= */

const ICON_PATHS = {
    users: (
        <>
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
            <circle cx="17" cy="9" r="2.5" />
            <path d="M17.5 14.2c2.4.2 4 2 4 5.3" />
        </>
    ),
    approval: (
        <>
            <circle cx="10" cy="8" r="4" />
            <path d="M3 21c0-4 3.2-7 7-7" />
            <path d="M14.5 18l2.2 2.2L21 16" />
        </>
    ),
    vacancy: (
        <>
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
        </>
    ),
    system: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="12" cy="10" r="3" />
            <path d="M6.5 18c.6-2.4 2.8-4 5.5-4s4.9 1.6 5.5 4" />
        </>
    ),
    adduser: (
        <>
            <circle cx="10" cy="8" r="4" />
            <path d="M2.5 21c0-4 3.4-7 7.5-7" />
            <path d="M18 8v6M15 11h6" />
        </>
    ),
    roles: (
        <>
            <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
            <circle cx="12" cy="10" r="2.5" />
            <path d="M7.8 16c.6-2 2.3-3 4.2-3s3.6 1 4.2 3" />
        </>
    ),
    data: (
        <>
            <rect x="5" y="4" width="14" height="17" rx="2" />
            <path d="M9 4h6v3H9zM9 12h6M9 16h6" />
        </>
    ),
    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
        </>
    )
};

const DashIcon = ({ type }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {ICON_PATHS[type]}
    </svg>
);


function Dashboard() {
  
    // Get logged-in user's name from localStorage
    const existName = localStorage.getItem("username") || "User";

    const username = existName
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");


    // Get first letter for profile avatar
    const profileLetter = username.charAt(0).toUpperCase();
  


    const [count, setCount] = useState({
        totalEmployee: 0,
        activeEmployee: 0
    });

    useEffect(() => {
        loadEmployeeCount();
    }, []);

    const loadEmployeeCount = () => {
        getEmployeeCount()
            .then((response) => {
                setCount(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };


    return (
        <div className="dashboard-page">

            {/* Sidebar */}
            <div className="dashboard-sidebar">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="dashboard-content">

                {/* Top Header */}
                <div className="dashboard-header">

                    <div className="search-box">
                        🔍
                        <input
                            type="text"
                            placeholder="Search anything..."
                        />
                    </div>

                    <div className="header-menu">
                        <span>Documents</span>
                        <span>News</span>
                        <span>Payslip</span>
                        <span>Report</span>
                    </div>

                    <div className="header-icons">
                        <span>✉</span>
                        <span>🔔</span>

                        <div className="profile">
                            <div className="profile-avatar">
                                {profileLetter}
                            </div>
                            <span className="profile-username">
                                {username}
                            </span>
                            <span>⌄</span>

                        </div>
                    </div>

                </div>


                {/* Page Body */}
                <div className="dashboard-body">

                    <h2 className="dashboard-title">Dashboard</h2>


                    {/* Statistics */}
                    <div className="stat-grid">

                        <div className="stat-card stat-blue">
                            <div className="stat-icon">
                                <DashIcon type="users" />
                            </div>

                            <div>
                                <p>Total Employees</p>
                                <h3>{count.totalCount}</h3>
                            </div>
                        </div>


                        <div className="stat-card stat-orange">
                            <div className="stat-icon">
                                <DashIcon type="approval" />
                            </div>

                            <div>
                                <p>Pending Approvals</p>
                                <h3>23</h3>
                            </div>
                        </div>


                        <div className="stat-card stat-green">
                            <div className="stat-icon">
                                <DashIcon type="vacancy" />
                            </div>

                            <div>
                                <p>Open Vacancies</p>
                                <h3>12</h3>
                            </div>
                        </div>


                        <div className="stat-card stat-purple">
                            <div className="stat-icon">
                                <DashIcon type="system" />
                            </div>

                            <div>
                                <p>System Users</p>
                                <h3>48</h3>
                            </div>
                        </div>

                    </div>


                    {/* Bottom Section */}
                    <div className="bottom-dashboard">

                        {/* Employee Status */}
                        <div className="panel employee-status-card">

                            <h3>Employee Status</h3>

                            <div className="status-body">

                                <div className="donut">

                                    <div className="donut-center">
                                        <strong>{count.totalCount}</strong>
                                        <span>Total</span>
                                    </div>

                                </div>


                                <div className="employee-summary">

                                    <div>
                                        <span className="dot active-dot"></span>
                                        Active
                                        <strong>{count.activeEmployee}</strong>
                                    </div>

                                    <div>
                                        <span className="dot leave-dot"></span>
                                        On Leave
                                        <strong>48</strong>
                                    </div>

                                    <div>
                                        <span className="dot resigned-dot"></span>
                                        Resigned
                                        <strong>32</strong>
                                    </div>

                                    <div>
                                        <span className="dot terminated-dot"></span>
                                        Terminated
                                        <strong>66</strong>
                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* Quick Links */}
                        <div className="panel quick-links-card">

                            <h3>Quick Links</h3>

                            <div className="quick-links">

                                <button type="button" className="quick-link">
                                    <span className="quick-icon quick-blue">
                                        <DashIcon type="adduser" />
                                    </span>
                                    Add User
                                </button>

                                <button type="button" className="quick-link">
                                    <span className="quick-icon quick-blue">
                                        <DashIcon type="roles" />
                                    </span>
                                    Manage Roles
                                </button>

                                <button type="button" className="quick-link">
                                    <span className="quick-icon quick-orange">
                                        <DashIcon type="data" />
                                    </span>
                                    Master Data
                                </button>

                                <button type="button" className="quick-link">
                                    <span className="quick-icon quick-purple">
                                        <DashIcon type="settings" />
                                    </span>
                                    System Settings
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
