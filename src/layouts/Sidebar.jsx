import React, { useEffect, useState } from "react";
import "./Sidebar.css";
import { Link, useHistory, useLocation } from "react-router-dom";
import { getLogo, uploadLogo, getSingleEmployee } from "../api/employeeService";

/* =========================================================
   ICON COMPONENT
========================================================= */

const ICON_PATHS = {
    dashboard: (
        <>
            <path d="M3 11l9-8 9 8" />
            <path d="M5 10v10h5v-6h4v6h5V10" />
        </>
    ),
    company: (
        <>
            <rect x="4" y="3" width="16" height="18" rx="1.5" />
            <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
        </>
    ),
    employees: (
        <>
            <circle cx="9" cy="8" r="3.5" />
            <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
            <circle cx="17" cy="9" r="2.5" />
            <path d="M17.5 14.2c2.4.2 4 2 4 5.3" />
        </>
    ),
    recruitment: (
        <>
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
        </>
    ),
    roles: (
        <>
            <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z" />
            <circle cx="12" cy="10" r="2.5" />
            <path d="M7.8 16c.6-2 2.3-3 4.2-3s3.6 1 4.2 3" />
        </>
    ),
    leave: (
        <>
            <rect x="3.5" y="5" width="17" height="15" rx="2" />
            <path d="M3.5 10h17M8 3v4M16 3v4" />
        </>
    ),
    reports: (
        <>
            <path d="M6 3h8l4 4v14H6z" />
            <path d="M14 3v4h4M9 13h6M9 17h6" />
        </>
    ),
    attendance: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </>
    ),
    payroll: (
        <>
            <rect x="3" y="6" width="18" height="14" rx="2" />
            <path d="M3 10h18M16 15h2" />
        </>
    ),
    performance: (
        <>
            <path d="M3 17l6-6 4 4 8-8" />
            <path d="M15 7h6v6" />
        </>
    ),
    help: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01" />
        </>
    ),
    logout: (
        <>
            <path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
            <path d="M16 8l4 4-4 4M20 12H9" />
        </>
    ),
    settings: (
        <>
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
        </>
    ),
    camera: (
        <>
            <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
            <circle cx="12" cy="13" r="3.5" />
        </>
    ),
    user: (
        <>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </>
    )
};

const Icon = ({ type }) => {
    return (
        <span className={`sidebar-icon icon-${type}`}>
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                {ICON_PATHS[type] || <circle cx="12" cy="12" r="2" />}
            </svg>
        </span>
    );
};

/* =========================================================
   SIDEBAR
========================================================= */

function Sidebar() {
    const history = useHistory();
    const location = useLocation();

    /* =====================================================
       ROLE
    ===================================================== */

    const role = localStorage.getItem("role") || "";
    const normalizedRole = role.toUpperCase();
    const roleLetter = role ? role.charAt(0).toUpperCase() : "A";

    /* =====================================================
       USER
    ===================================================== */

    const [user, setUser] = useState(null);
    const [userLoading, setUserLoading] = useState(true);

     const existName = localStorage.getItem("username") || "User";

    const username = existName
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");



    useEffect(() => {
        getSingleEmployee(0)
            .then((res) => {
                console.log("Employee:", res.data);
                setUser(res.data);
                setUserLoading(false);
            })
            .catch((error) => {
                console.log("Get Employee Error:", error);
                setUserLoading(false);
                alert("Unable to getSingle Employee  details in sidebar");
            });
    }, []);

    /* =====================================================
       LOGO
    ===================================================== */

    const [logo, setLogo] = useState("");
    const [uploadingLogo, setUploadingLogo] = useState(false);

    useEffect(() => {
        getLogo()
            .then((response) => {
                console.log("Logo path from backend:", response.data);

                if (response.data) {
                    const logoUrl = `http://localhost:8080${response.data}`;
                    setLogo(logoUrl);
                } else {
                    setLogo("");
                }
            })
            .catch((error) => {
                console.error("Logo retrieve error:", error);
                setLogo("");
            });
    }, []);

    /* =====================================================
       ROLE ACCESS
    ===================================================== */

    const canManageRole = ["ADMIN", "SUPER_ADMIN"].includes(normalizedRole);

    const canAccessEmployees = [
        "ADMIN",
        "HR",
        "SUPER_ADMIN",
        "MANAGER"
    ].includes(normalizedRole);

    const canAccessCompany = ["SUPER_ADMIN"].includes(normalizedRole);

    /* =====================================================
       MENU STATES
    ===================================================== */

    const [isCompanyOpen, setIsCompanyOpen] = useState(
        location.pathname.startsWith("/company")
    );

    const [isEmployeesOpen, setIsEmployeesOpen] = useState(
        location.pathname.startsWith("/employees")
    );

    const [isRecruitmentOpen, setIsRecruitmentOpen] = useState(
        location.pathname.startsWith("/jobs") ||
        location.pathname.startsWith("/candidates") ||
        location.pathname.startsWith("/recruitment")
    );

    const [isRolesOpen, setIsRolesOpen] = useState(
        location.pathname.startsWith("/roles")
    );

    const [isLeaveOpen, setIsLeaveOpen] = useState(
        location.pathname.startsWith("/leave")
    );

    const [isReportsOpen, setIsReportsOpen] = useState(
        location.pathname.startsWith("/reports") ||
        location.pathname.startsWith("/employee-reports")
    );

    /* =====================================================
       LOGO UPLOAD
    ===================================================== */

    const handleLogoUpload = async (event) => {
        const file = event.target.files[0];

        if (!file) {
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            event.target.value = "";
            return;
        }

        const maxSize = 500 * 1024;

        if (file.size > maxSize) {
            alert("Logo size should be less than 500 KB.");
            event.target.value = "";
            return;
        }

        try {
            setUploadingLogo(true);

            const response = await uploadLogo(file);

            console.log("Logo upload response:", response);

            const previewUrl = URL.createObjectURL(file);
            setLogo(previewUrl);

            alert("Logo uploaded successfully.");
        } catch (error) {
            console.error("Logo upload error:", error);
            alert("Logo upload failed. Please try again.");
        } finally {
            setUploadingLogo(false);
            event.target.value = "";
        }
    };

    /* =====================================================
       LOGOUT
    ===================================================== */

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        localStorage.removeItem("username");

        history.push("/login");
    };

    /* =====================================================
       ACTIVE MENU
    ===================================================== */

    const isActive = (path) => {
        return location.pathname === path
            ? "sidebar-subitem active-subitem"
            : "sidebar-subitem";
    };

    /* =====================================================
       RENDER
    ===================================================== */

    return (
        <aside className="sidebar">

            {/* =================================================
                COMPANY LOGO
            ================================================= */}

            <div className="sidebar-header">

                <div className="logo-container">
                    {logo ? (
                        <img
                            src={logo}
                            alt="Company Logo"
                            className="company-logo"
                        />
                    ) : (
                        <div className="default-logo">HR</div>
                    )}
                </div>

                {canManageRole && (
                    <>
                        <input
                            type="file"
                            id="logoUpload"
                            accept="image/*"
                            className="hidden-file-input"
                            onChange={handleLogoUpload}
                        />

                        <label
                            htmlFor="logoUpload"
                            className="logo-camera"
                            title={
                                uploadingLogo
                                    ? "Uploading..."
                                    : "Upload Company Logo"
                            }
                        >
                            {uploadingLogo ? "..." : "📷"}
                        </label>
                    </>
                )}

            </div>

            {/* =================================================
                USER PROFILE
            ================================================= */}

            <div className="sidebar-profile">

                <div className="profile-avatar">
                    {roleLetter}
                </div>

                <div className="profile-info">

                    <div className="profile-name">
                        {userLoading ? "Hi User1" : `Hi ${username}`}
                    </div>

                    <Link to="/profile" className="profile-link">
                        View My Info
                    </Link>

                </div>

                <Link
                    to="/settings"
                    className="profile-settings"
                    title="Settings"
                >
                    ⚙
                </Link>

            </div>

            {/* =================================================
                MENU
            ================================================= */}

            <div className="sidebar-menu">

                {/* DASHBOARD */}

                <Link
                    to="/dashboard"
                    className={
                        location.pathname === "/dashboard"
                            ? "sidebar-item active"
                            : "sidebar-item"
                    }
                >
                    <Icon type="dashboard" />
                    <span>Home</span>
                </Link>

                {/* ENGAGE */}

                <div className="sidebar-item">
                    <Icon type="attendance" />
                    <span>Engage</span>
                </div>

                {/* COMPANY */}

                {canAccessCompany && (
                    <>
                        <div
                            className={
                                isCompanyOpen
                                    ? "sidebar-item menu-open"
                                    : "sidebar-item"
                            }
                            onClick={() => setIsCompanyOpen(!isCompanyOpen)}
                        >
                            <Icon type="company" />
                            <span>Company</span>

                            <span className="menu-arrow">
                                {isCompanyOpen ? "⌄" : "›"}
                            </span>
                        </div>

                        {isCompanyOpen && (
                            <div className="sidebar-submenu">
                                <Link
                                    to="/company"
                                    className={isActive("/company")}
                                >
                                    Company List
                                </Link>
                            </div>
                        )}
                    </>
                )}

                {/* EMPLOYEES */}

                {canAccessEmployees && (
                    <>
                        <div
                            className={
                                isEmployeesOpen
                                    ? "sidebar-item menu-open"
                                    : "sidebar-item"
                            }
                            onClick={() =>
                                setIsEmployeesOpen(!isEmployeesOpen)
                            }
                        >
                            <Icon type="employees" />
                            <span>Employees</span>

                            <span className="menu-arrow">
                                {isEmployeesOpen ? "⌄" : "›"}
                            </span>
                        </div>

                        {isEmployeesOpen && (
                            <div className="sidebar-submenu">
                                <Link
                                    to="/employees"
                                    className={isActive("/employees")}
                                >
                                    Employees List
                                </Link>
                            </div>
                        )}
                    </>
                )}

                {/* RECRUITMENT */}

                {canAccessEmployees && (
                    <>
                        <div
                            className={
                                isRecruitmentOpen
                                    ? "sidebar-item menu-open"
                                    : "sidebar-item"
                            }
                            onClick={() =>
                                setIsRecruitmentOpen(!isRecruitmentOpen)
                            }
                        >
                            <Icon type="recruitment" />
                            <span>Recruitment</span>

                            <span className="menu-arrow">
                                {isRecruitmentOpen ? "⌄" : "›"}
                            </span>
                        </div>

                        {isRecruitmentOpen && (
                            <div className="sidebar-submenu">

                                <Link
                                    to="/jobs"
                                    className={isActive("/jobs")}
                                >
                                    Jobs
                                </Link>

                                <Link
                                    to="/candidates"
                                    className={isActive("/candidates")}
                                >
                                    Candidates
                                </Link>

                                <Link
                                    to="/recruitmentSettings"
                                    className={isActive("/recruitmentSettings")}
                                >
                                    Settings
                                </Link>

                            </div>
                        )}
                    </>
                )}

                {/* ROLES */}

                {canManageRole && (
                    <>
                        <div
                            className={
                                isRolesOpen
                                    ? "sidebar-item menu-open"
                                    : "sidebar-item"
                            }
                            onClick={() => setIsRolesOpen(!isRolesOpen)}
                        >
                            <Icon type="roles" />
                            <span>Roles</span>

                            <span className="menu-arrow">
                                {isRolesOpen ? "⌄" : "›"}
                            </span>
                        </div>

                        {isRolesOpen && (
                            <div className="sidebar-submenu">
                                <Link
                                    to="/roles"
                                    className={isActive("/roles")}
                                >
                                    Roles List
                                </Link>
                            </div>
                        )}
                    </>
                )}

                {/* LEAVE */}

                <div
                    className={
                        isLeaveOpen
                            ? "sidebar-item menu-open"
                            : "sidebar-item"
                    }
                    onClick={() => setIsLeaveOpen(!isLeaveOpen)}
                >
                    <Icon type="leave" />
                    <span>Leave</span>

                    <span className="menu-arrow">
                        {isLeaveOpen ? "⌄" : "›"}
                    </span>
                </div>

                {isLeaveOpen && (
                    <div className="sidebar-submenu">

                        <Link
                            to="/leaveDetailsList"
                            className={isActive("/leaveDetailsList")}
                        >
                            Leave Details List
                        </Link>

                        {canAccessEmployees && (
                            <Link
                                to="/leaveRequestList"
                                className={isActive("/leaveRequestList")}
                            >
                                Leave Request List
                            </Link>
                        )}

                    </div>
                )}

                {/* REPORTS */}

                <div
                    className={
                        isReportsOpen
                            ? "sidebar-item menu-open"
                            : "sidebar-item"
                    }
                    onClick={() => setIsReportsOpen(!isReportsOpen)}
                >
                    <Icon type="reports" />
                    <span>Reports</span>

                    <span className="menu-arrow">
                        {isReportsOpen ? "⌄" : "›"}
                    </span>
                </div>

                {isReportsOpen && (
                    <div className="sidebar-submenu">
                        <Link
                            to="/employee-reports"
                            className={isActive("/employee-reports")}
                        >
                            Employee Reports
                        </Link>
                    </div>
                )}

                {/* ATTENDANCE */}

                <Link
                    to="/attendance"
                    className={
                        location.pathname === "/attendance"
                            ? "sidebar-item active"
                            : "sidebar-item"
                    }
                >
                    <Icon type="attendance" />
                    <span>Attendance</span>
                </Link>

                {/* PAYROLL */}

                <div className="sidebar-item">
                    <Icon type="payroll" />
                    <span>Payroll</span>
                    <span className="menu-arrow">›</span>
                </div>

                {/* PERFORMANCE */}

                <div className="sidebar-item">
                    <Icon type="performance" />
                    <span>Performance</span>
                    <span className="menu-arrow">›</span>
                </div>

                {/* EXPENSE CLAIMS */}

                <div className="sidebar-item">
                    <Icon type="reports" />
                    <span>Expense Claims</span>
                </div>

                {/* DOCUMENT CENTER */}

                <div className="sidebar-item">
                    <Icon type="company" />
                    <span>Document Center</span>
                </div>

                {/* PEOPLE */}

                <div className="sidebar-item">
                    <Icon type="employees" />
                    <span>People</span>
                </div>

            </div>

            {/* =================================================
                BOTTOM
            ================================================= */}

            <div className="sidebar-bottom">

                <div className="sidebar-item help-item">
                    <Icon type="help" />
                    <span>Help Center</span>
                    <span className="help-count">8</span>
                </div>

            </div>

            {/* =================================================
                LOGOUT
            ================================================= */}

            <div className="sidebar-logout">

                <button
                    type="button"
                    className="logout-button"
                    onClick={handleLogout}
                >
                    <Icon type="logout" />
                    <span>Logout</span>
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;
