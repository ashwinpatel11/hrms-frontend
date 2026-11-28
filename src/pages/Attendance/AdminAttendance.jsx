import React, { useEffect, useState } from "react";
import Sidebar from "../../layouts/Sidebar";

import {
    monthlyAttendance,
    //signInAttendance as signInAttendanceApi
} from "../../api/employeeService";

import "./AdminAttendance.css";


function AdminAttendance() {

    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
//    const [signingIn, setSigningIn] = useState(false);

    const [selectedMonth, setSelectedMonth] = useState("2026-08");


    useEffect(() => {
        loadAttendance();
    }, []);


    /* =========================
       Load Attendance
    ========================= */

    const loadAttendance = () => {

        setLoading(true);

        monthlyAttendance()
            .then((res) => {

                console.log("My Attendance:", res.data);

                setAttendance(
                    Array.isArray(res.data)
                        ? res.data
                        : []
                );

            })
            .catch((err) => {

                console.error(
                    "Error fetching attendance:",
                    err
                );

                setAttendance([]);

            })
            .finally(() => {

                setLoading(false);

            });
    };


    /* =========================
       Sign In
    ========================= */

    // const handleSignIn = () => {

    //     if (signingIn) {
    //         return;
    //     }


    //     if (!navigator.geolocation) {

    //         alert(
    //             "Geolocation is not supported by this browser."
    //         );

    //         return;
    //     }


    //     setSigningIn(true);

    //     console.log("Requesting employee location...");


    //     navigator.geolocation.getCurrentPosition(

    //         (position) => {

    //             const latitude =
    //                 position.coords.latitude;

    //             const longitude =
    //                 position.coords.longitude;


    //             console.log(
    //                 "Latitude:",
    //                 latitude
    //             );

    //             console.log(
    //                 "Longitude:",
    //                 longitude
    //             );


    //             const locationRequest = {

    //                 latitude: String(latitude),

    //                 longitude: String(longitude)

    //             };


    //             console.log(
    //                 "Location Request:",
    //                 locationRequest
    //             );


    //             /* =========================
    //                Backend API
    //             ========================= */

    //             signInAttendanceApi(locationRequest)

    //                 .then((res) => {

    //                     console.log(
    //                         "Sign In Response:",
    //                         res.data
    //                     );


    //                     alert(
    //                         res.data ||
    //                         "Attendance signed in successfully"
    //                     );


    //                     // Refresh attendance
    //                     loadAttendance();

    //                 })

    //                 .catch((error) => {

    //                     console.error(
    //                         "Sign In Error:",
    //                         error
    //                     );


    //                     const data =
    //                         error.response?.data;


    //                     console.log(
    //                         "Backend Error Response:",
    //                         data
    //                     );


    //                     /*
    //                      * Already signed in
    //                      */

    //                     if (
    //                         data?.msg ===
    //                         "You_are_Already_SingIn"
    //                     ) {

    //                         alert(
    //                             "You are already signed in today."
    //                         );

    //                         return;
    //                     }


    //                     /*
    //                      * Other backend error
    //                      */

    //                     if (typeof data === "string") {

    //                         alert(data);

    //                     } else {

    //                         alert(
    //                             data?.msg ||
    //                             "Failed to sign in attendance"
    //                         );
    //                     }

    //                 })

    //                 .finally(() => {

    //                     setSigningIn(false);

    //                 });

    //         },


    //         /* =========================
    //            Location Error
    //         ========================= */

    //         (error) => {

    //             console.error(
    //                 "Location Error:",
    //                 error
    //             );


    //             setSigningIn(false);


    //             if (
    //                 error.code ===
    //                 error.PERMISSION_DENIED
    //             ) {

    //                 alert(
    //                     "Location permission denied. Please allow location access."
    //                 );

    //             }
    //             else if (
    //                 error.code ===
    //                 error.POSITION_UNAVAILABLE
    //             ) {

    //                 alert(
    //                     "Location unavailable. Please check your GPS or location settings."
    //                 );

    //             }
    //             else if (
    //                 error.code ===
    //                 error.TIMEOUT
    //             ) {

    //                 alert(
    //                     "Location request timed out. Please try again."
    //                 );

    //             }
    //             else {

    //                 alert(
    //                     "Unable to get your current location."
    //                 );
    //             }

    //         },


    //         /* =========================
    //            Location Options
    //         ========================= */

    //         {
    //             enableHighAccuracy: false,

    //             timeout: 30000,

    //             maximumAge: 60000
    //         }
    //     );
    // };


    /* =========================
       Month Change
    ========================= */

    const handleMonthChange = (e) => {

        const month = e.target.value;

        setSelectedMonth(month);

        console.log(
            "Selected Month:",
            month
        );

        /*
         * Later monthly API can be called here.
         *
         * Example:
         *
         * getMonthlyAttendance(year, month)
         */

    };


    /* =========================
       Statistics
    ========================= */

    const presentDays = attendance.length;


    const totalHours = attendance.reduce(
        (total, item) => {

            if (!item.totalHrs) {
                return total;
            }

            const match =
                item.totalHrs.match(
                    /(\d+)\s*Hours?\s*(\d+)\s*Minutes?/
                );

            if (!match) {
                return total;
            }

            const hours =
                parseInt(match[1], 10);

            const minutes =
                parseInt(match[2], 10);

            return total + hours + minutes / 60;

        },
        0
    );


    const formattedTotalHours =
        totalHours > 0
            ? `${Math.floor(totalHours)}h ${Math.round(
                (totalHours % 1) * 60
            )}m`
            : "0h";


    const averageHours =
        presentDays > 0
            ? totalHours / presentDays
            : 0;


    const formattedAverageHours =
        averageHours > 0
            ? `${Math.floor(averageHours)}h ${Math.round(
                (averageHours % 1) * 60
            )}m`
            : "0h";


    /* =========================
       JSX
    ========================= */

    return (

        <div className="attendance-page">


            {/* Sidebar */}

            <Sidebar />


            {/* Main */}

            <div className="attendance-main">


                {/* =========================
                   Page Header
                ========================= */}

                <div className="attendance-header">

                    <div>

                        <h2>
                            My Attendance
                        </h2>

                        <p>
                            View your attendance and
                            working hours
                        </p>

                    </div>


                    <div className="attendance-header-right">


                        {/* Month */}

                        <select
                            className="month-selector"
                            value={selectedMonth}
                            onChange={handleMonthChange}
                        >

                            <option value="2026-08">
                                August 2026
                            </option>

                            <option value="2026-07">
                                July 2026
                            </option>

                            <option value="2026-06">
                                June 2026
                            </option>

                            <option value="2026-05">
                                May 2026
                            </option>

                        </select>


                        {/* Present */}

                        <div className="attendance-summary">

                            <span>
                                Present
                            </span>

                            <strong>
                                {presentDays}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =========================
                   Statistics
                ========================= */}

                <div className="attendance-stats">


                    {/* Present Days */}

                    <div className="attendance-stat-card">

                        <div className="attendance-stat-label">
                            Present Days
                        </div>

                        <div className="attendance-stat-value">
                            {presentDays}
                        </div>

                        <div className="attendance-stat-subtitle">
                            This month
                        </div>

                    </div>


                    {/* Working Days */}

                    <div className="attendance-stat-card">

                        <div className="attendance-stat-label">
                            Working Days
                        </div>

                        <div className="attendance-stat-value">
                            22
                        </div>

                        <div className="attendance-stat-subtitle">
                            This month
                        </div>

                    </div>


                    {/* Total Hours */}

                    <div className="attendance-stat-card">

                        <div className="attendance-stat-label">
                            Total Hours
                        </div>

                        <div className="attendance-stat-value">
                            {formattedTotalHours}
                        </div>

                        <div className="attendance-stat-subtitle">
                            This month
                        </div>

                    </div>


                    {/* Average Hours */}

                    <div className="attendance-stat-card">

                        <div className="attendance-stat-label">
                            Avg. Hours
                        </div>

                        <div className="attendance-stat-value">
                            {formattedAverageHours}
                        </div>

                        <div className="attendance-stat-subtitle">
                            Per working day
                        </div>

                    </div>

                </div>


                {/* =========================
                   Attendance Card
                ========================= */}

                <div className="attendance-card">


                    {/* Card Header */}

                    <div className="attendance-card-header">

                        <div>

                            <h3>
                                Attendance History
                            </h3>

                            <p>
                                Your daily attendance
                                details
                            </p>

                        </div>


                        <div>

                            <button
                                type="button"
                                className="refresh-btn"
                                onClick={loadAttendance}
                                disabled={loading}
                            >
                                {loading
                                    ? "Loading..."
                                    : "↻ Refresh"}
                            </button>

                        </div>

                    </div>


                    {/* =========================
                       Loading
                    ========================= */}

                    {loading ? (

                        <div className="attendance-message">

                            Loading attendance...

                        </div>

                    ) : attendance.length === 0 ? (

                        /* =========================
                           No Data
                        ========================= */

                        <div className="attendance-message">

                            No attendance found for
                            selected month.

                        </div>

                    ) : (

                        /* =========================
                           Table
                        ========================= */

                        <div className="attendance-table-container">

                            <table className="attendance-table">

                                <thead>

                                    <tr>

                                        <th>
                                            #
                                        </th>

                                        <th>
                                            Date
                                        </th>

                                        <th>
                                            Sign In
                                        </th>

                                        <th>
                                            Sign Out
                                        </th>

                                        <th>
                                            Total Hours
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {attendance.map(
                                        (item, index) => (

                                            <tr
                                                key={
                                                    item.id ||
                                                    index
                                                }
                                            >

                                                <td>
                                                    {index + 1}
                                                </td>


                                                <td>
                                                    {item.localDate ||
                                                        "--"}
                                                </td>


                                                <td className="login-time">

                                                    {item.inTime ||
                                                        "--"}

                                                </td>


                                                <td className="logout-time">

                                                    {item.outTime ||
                                                        "--"}

                                                </td>


                                                <td className="total-hours">

                                                    {item.totalHrs ||
                                                        "--"}

                                                </td>


                                                <td>

                                                    <span className="present-badge">

                                                        {item.status ||
                                                            "PRESENT"}

                                                    </span>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}


export default AdminAttendance;