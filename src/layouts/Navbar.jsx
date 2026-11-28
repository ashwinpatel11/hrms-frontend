// import "./Navbar.scss";

// import { Link } from "react-router-dom";
// import NavItem from "./NavItem";
// import React from "react";

// export default function Navbar() {
//   return (
//     <nav className='navbar navbar-expand-lg navbar-light py-4'>
//       <div className='container'>
//         <Link to='/' className='navbar-brand fs-2 fw-bold'>
//           HRMS <span className='text-secondary'>Project</span>
//         </Link>
//         <button
//           className='navbar-toggler'
//           type='button'
//           data-bs-toggle='collapse'
//           data-bs-target='#navbarmenu'
//           aria-controls='navbarmenu'
//           aria-expanded='false'
//           aria-label='Toggle navigation'
//         >
//           <span className='navbar-toggler-icon' />
//         </button>
//         <div className='collapse navbar-collapse' id='navbarmenu'>
//           <ul className='navbar-nav me-auto mb-2 mb-lg-0 w-100 justify-content-center'>
//             <NavItem linkTo='/home' name='Home' iconClassName='bi bi-house' />
//             <NavItem linkTo='/login' name='Login' iconClassName='bi bi-house' />
//             <NavItem linkTo='/jobadvert' name='Find a Job' iconClassName='bi bi-search' />
//             <NavItem linkTo='/about' name='About Us' iconClassName='bi bi-info-circle' />
//             <NavItem linkTo='/jobadvert/add' name='Post a Job' iconClassName='bi bi-card-text' />
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }

import React from "react";
import "./Navbar.css";

function Navbar() {

    const username = localStorage.getItem("username") || "User";

    return (
        <div className="top-navbar">

            {/* Search */}
            <div className="navbar-search">
                <span className="search-icon">⌕</span>

                <input
                    type="text"
                    placeholder="Search anything..."
                />

                <span className="search-shortcut">
                    ⌘ F
                </span>
            </div>


            {/* Menu */}
            <div className="navbar-menu">

                <span className="navbar-menu-item">
                    Documents
                </span>

                <span className="navbar-menu-item">
                    News
                </span>

                <span className="navbar-menu-item">
                    Payslip
                </span>

                <span className="navbar-menu-item">
                    Report
                </span>

            </div>


            {/* Right Side */}
            <div className="navbar-right">

                {/* Mail */}
                <button className="navbar-icon-button">
                    ✉
                    <span className="notification-dot"></span>
                </button>


                {/* Notification */}
                <button className="navbar-icon-button">
                    ♧
                    <span className="notification-dot"></span>
                </button>


                {/* Profile */}
                <div className="navbar-profile">

                    <div className="navbar-avatar">
                        {username.charAt(0).toUpperCase()}
                    </div>

                    <span className="navbar-arrow">
                       ⌄
                    </span>

                </div>

            </div>

        </div>
    );
}

export default Navbar;