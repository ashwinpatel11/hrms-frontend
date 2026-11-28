import React, { useCallback, useEffect, useState } from "react";
import Sidebar from "../../layouts/Sidebar";

import {
    getTodayAttendance,
    monthlyAttendance,
    signInAttendance,
    signOutAttendance
} from "../../api/employeeService";

import "./MyAttendance.css";


/* =====================================================
   CURRENT MONTH
===================================================== */

const getCurrentMonth = () => {

    const today = new Date();

    return `${today.getFullYear()}-${String(
        today.getMonth() + 1
    ).padStart(2, "0")}`;
};


/* =====================================================
   MONTH OPTIONS
===================================================== */

const getMonthOptions = () => {

    const options = [];
    const today = new Date();

    for (let i = 0; i < 12; i++) {

        const date = new Date(
            today.getFullYear(),
            today.getMonth() - i,
            1
        );

        const value =
            `${date.getFullYear()}-${String(
                date.getMonth() + 1
            ).padStart(2, "0")}`;

        const label =
            date.toLocaleString("default", {
                month: "long",
                year: "numeric"
            });

        options.push({
            value,
            label
        });

    }

    return options;
};


function MyAttendance() {

    /* =====================================================
       STATE
    ===================================================== */

    const [attendance, setAttendance] = useState([]);

    const [todayAttendance, setTodayAttendance] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [signingIn, setSigningIn] =
        useState(false);

    const [signingOut, setSigningOut] =
        useState(false);

    const [selectedMonth, setSelectedMonth] =
        useState(getCurrentMonth());

    const [selectedDate, setSelectedDate] =
        useState(null);


    /* =====================================================
       MONTH OPTIONS
    ===================================================== */

    const monthOptions = getMonthOptions();


    /* =====================================================
       LOAD MONTHLY ATTENDANCE
    ===================================================== */

    const loadAttendance = useCallback((
        month = selectedMonth
    ) => {

        setLoading(true);

        monthlyAttendance(month)

            .then((res) => {

                console.log("My Monthly Attendance:",res.data);
                const data = Array.isArray(res.data)  ? res.data : [];
                setAttendance(data);


                /*
                 * Automatically select first
                 * attendance date
                 */

                if (data.length > 0) {

                    setSelectedDate(
                        data[0].localDate
                    );

                } else {
                    setSelectedDate(null);
                }

            })

            .catch((error) => {

                console.error("Error fetching monthly attendance:", error );
                setAttendance([]);
                setSelectedDate(null);

            })

            .finally(() => {
                setLoading(false);
            });

    }, [selectedMonth]);


    /* =====================================================
       LOAD TODAY ATTENDANCE
    ===================================================== */

    const loadTodayAttendance = useCallback(() => {

        getTodayAttendance()

            .then((res) => {

                console.log(
                    "Today's Attendance:",
                    res.data
                );

                setTodayAttendance(res.data);

            })

            .catch((error) => {

                console.error(
                    "Error fetching today's attendance:",
                    error
                );

                setTodayAttendance(null);

            });

    }, []);


    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    useEffect(() => {

        loadAttendance();

        loadTodayAttendance();

    }, [loadAttendance, loadTodayAttendance]);


    /* =====================================================
       REFRESH
    ===================================================== */

    const refreshAttendance = () => {

        loadAttendance(selectedMonth);

        loadTodayAttendance();

    };


    /* =====================================================
       SIGN IN
    ===================================================== */

    const handleSignIn = () => {

        if (signingIn) {
            return;
        }


        if (!navigator.geolocation) {

            alert(
                "Geolocation is not supported by this browser."
            );

            return;

        }


        setSigningIn(true);


        navigator.geolocation.getCurrentPosition(

            (position) => {

                const latitude =
                    position.coords.latitude;

                const longitude =
                    position.coords.longitude;


                const locationRequest = {

                    latitude: String(latitude),

                    longitude: String(longitude)

                };


                signInAttendance(locationRequest)

                    .then((res) => {

                        alert(
                            res.data ||
                            "Attendance signed in successfully"
                        );


                        loadAttendance(
                            selectedMonth
                        );

                        loadTodayAttendance();

                    })

                    .catch((error) => {

                        console.error(
                            "Sign In Error:",
                            error
                        );


                        const data =
                            error.response?.data;


                        if (
                            data?.msg ===
                            "You_are_Already_SingIn"
                        ) {

                            alert(
                                "You are already signed in today."
                            );

                            loadTodayAttendance();

                            return;

                        }


                        if (
                            typeof data === "string"
                        ) {

                            alert(data);

                        } else {

                            alert(
                                data?.msg ||
                                "Failed to sign in attendance"
                            );

                        }

                    })

                    .finally(() => {

                        setSigningIn(false);

                    });

            },


            (error) => {

                console.error(
                    "Location Error:",
                    error
                );


                setSigningIn(false);


                if (
                    error.code ===
                    error.PERMISSION_DENIED
                ) {

                    alert(
                        "Location permission denied. Please allow location access."
                    );

                }

                else if (
                    error.code ===
                    error.POSITION_UNAVAILABLE
                ) {

                    alert(
                        "Location unavailable. Please check your GPS or location settings."
                    );

                }

                else if (
                    error.code ===
                    error.TIMEOUT
                ) {

                    alert(
                        "Location request timed out. Please try again."
                    );

                }

                else {

                    alert(
                        "Unable to get your current location."
                    );

                }

            },


            {

                enableHighAccuracy: false,

                timeout: 30000,

                maximumAge: 60000

            }

        );

    };


    /* =====================================================
       SIGN OUT
    ===================================================== */

    const handleSignOut = () => {

        if (signingOut) {
            return;
        }


        const confirmSignOut =
            window.confirm(
                "Are you sure you want to sign out?"
            );


        if (!confirmSignOut) {
            return;
        }


        setSigningOut(true);


        signOutAttendance()

            .then((res) => {

                alert(
                    res.data ||
                    "Attendance signed out successfully"
                );


                loadAttendance(
                    selectedMonth
                );

                loadTodayAttendance();

            })

            .catch((error) => {

                console.error(
                    "Sign Out Error:",
                    error
                );


                const data =
                    error.response?.data;


                if (
                    typeof data === "string"
                ) {

                    alert(data);

                } else {

                    alert(
                        data?.msg ||
                        "Failed to sign out attendance"
                    );

                }

            })

            .finally(() => {

                setSigningOut(false);

            });

    };


    /* =====================================================
       MONTH CHANGE
    ===================================================== */

    const handleMonthChange = (e) => {

        const month =
            e.target.value;

        setSelectedMonth(month);

        loadAttendance(month);

    };


    /* =====================================================
       FIND ATTENDANCE BY DATE
    ===================================================== */

    const getAttendanceByDate = (date) => {

        return attendance.find(
            (item) =>
                item.localDate === date
        );

    };


    /* =====================================================
       CALENDAR YEAR / MONTH
    ===================================================== */

    const [
        calendarYear,
        calendarMonth
    ] = selectedMonth
        .split("-")
        .map(Number);


    /* =====================================================
       FIRST DAY
    ===================================================== */

    const firstDay = new Date(
        calendarYear,
        calendarMonth - 1,
        1
    );


    /* =====================================================
       DAYS IN MONTH
    ===================================================== */

    const daysInMonth = new Date(
        calendarYear,
        calendarMonth,
        0
    ).getDate();


    /*
     * JavaScript:
     *
     * Sunday = 0
     * Monday = 1
     * Tuesday = 2
     *
     * Calendar starts from Monday.
     */

    const firstDayIndex =
        firstDay.getDay() === 0
            ? 6
            : firstDay.getDay() - 1;


    /* =====================================================
       CALENDAR CELLS
    ===================================================== */

    const calendarCells = [];


    /*
     * Empty cells before first day
     */

    for (
        let i = 0;
        i < firstDayIndex;
        i++
    ) {

        calendarCells.push(null);

    }


    /*
     * Actual days
     */

    for (
        let day = 1;
        day <= daysInMonth;
        day++
    ) {

        calendarCells.push(day);

    }


    /* =====================================================
       DATE FORMAT
    ===================================================== */

    const formatDate = (day) => {

        return `${calendarYear}-${String(
            calendarMonth
        ).padStart(2, "0")}-${String(
            day
        ).padStart(2, "0")}`;

    };


    /* =====================================================
       SELECT DATE
    ===================================================== */

    const handleDateClick = (day) => {

        if (!day) {
            return;
        }

        const date =
            formatDate(day);

        setSelectedDate(date);

    };


    /* =====================================================
       SELECTED ATTENDANCE
    ===================================================== */

    const selectedAttendance =
        selectedDate
            ? getAttendanceByDate(
                selectedDate
            )
            : null;


    /* =====================================================
       STATISTICS
    ===================================================== */

    const presentDays =
        attendance.filter(
            (item) =>
                item.status !== "ABSENT"
        ).length;


    const totalHours =
        attendance.reduce(
            (total, item) => {

                if (!item.totalHrs) {
                    return total;
                }


                const match =
                    item.totalHrs.match(
                        /(\d+)\s*Hours?\s*(\d+)\s*Minutes?/i
                    );


                if (!match) {
                    return total;
                }


                const hours =
                    parseInt(
                        match[1],
                        10
                    );


                const minutes =
                    parseInt(
                        match[2],
                        10
                    );


                return (
                    total +
                    hours +
                    minutes / 60
                );

            },
            0
        );


    const formattedTotalHours =
        totalHours > 0

            ? `${Math.floor(
                totalHours
            )}h ${Math.round(
                (totalHours % 1) * 60
            )}m`

            : "0h";


    const averageHours =
        presentDays > 0
            ? totalHours / presentDays
            : 0;


    const formattedAverageHours =
        averageHours > 0

            ? `${Math.floor(
                averageHours
            )}h ${Math.round(
                (averageHours % 1) * 60
            )}m`

            : "0h";


    /* =====================================================
       TODAY STATUS
    ===================================================== */

    const isSignedIn =
        !!todayAttendance?.inTime;


    const isSignedOut =
        !!todayAttendance?.outTime;


    /* =====================================================
       TODAY DATE
    ===================================================== */

    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="container-fluid attendance-page">

            <div className="row attendance-page-row">


                {/* =================================================
                   SIDEBAR
                ================================================= */}

                <div className="col-md-2 p-0 attendance-sidebar">

                    <Sidebar />

                </div>


                {/* =================================================
                   MAIN CONTENT
                ================================================= */}

                <div className="col-md-10 p-0 attendance-main">

                    <div className="attendance-content">


                        {/* =================================================
                           PAGE HEADER
                        ================================================= */}

                        <div className="attendance-header">

                            <div>

                                <h2>
                                    My Attendance
                                </h2>

                                <p>
                                    View your attendance and working hours
                                </p>

                            </div>


                            <div className="attendance-header-right">


                                {/* Month Selector */}

                                <select
                                    className="month-selector"
                                    value={selectedMonth}
                                    onChange={handleMonthChange}
                                >

                                    {monthOptions.map(
                                        (month) => (

                                            <option
                                                key={month.value}
                                                value={month.value}
                                            >
                                                {month.label}
                                            </option>

                                        )
                                    )}

                                </select>


                                {/* Present Summary */}

                                <div className="attendance-summary">

                                    <span>
                                        Present
                                    </span>

                                    <strong>
                                        {presentDays}
                                    </strong>

                                </div>


                                {/* Today Attendance */}

                                <div className="today-attendance-card">

                                    <div className="today-attendance-info">

                                        <div
                                            className={
                                                isSignedIn
                                                    ? "attendance-status-dot signed-in"
                                                    : "attendance-status-dot"
                                            }
                                        />

                                        <div>

                                            <div className="today-attendance-status">

                                                {isSignedOut
                                                    ? "Attendance Completed"
                                                    : isSignedIn
                                                        ? "Signed In"
                                                        : "Not Signed In"}

                                            </div>

                                            <div className="today-attendance-time">

                                                {isSignedOut
                                                    ? `${todayAttendance.inTime} - ${todayAttendance.outTime}`
                                                    : isSignedIn
                                                        ? `In: ${todayAttendance.inTime}`
                                                        : "Today"}

                                            </div>

                                        </div>

                                    </div>


                                    {/* Sign In */}

                                    {!isSignedIn && (

                                        <button
                                            type="button"
                                            className="sign-in-btn"
                                            onClick={handleSignIn}
                                            disabled={signingIn}
                                        >

                                            <span>
                                                ↗
                                            </span>

                                            {signingIn
                                                ? "Signing In..."
                                                : "Sign In"}

                                        </button>

                                    )}


                                    {/* Sign Out */}

                                    {isSignedIn &&
                                        !isSignedOut && (

                                            <button
                                                type="button"
                                                className="sign-out-btn"
                                                onClick={handleSignOut}
                                                disabled={signingOut}
                                            >

                                                <span>
                                                    ↙
                                                </span>

                                                {signingOut
                                                    ? "Signing Out..."
                                                    : "Sign Out"}

                                            </button>

                                        )}


                                    {/* Completed */}

                                    {isSignedIn &&
                                        isSignedOut && (

                                            <div className="attendance-completed">

                                                ✓ Completed

                                            </div>

                                        )}

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                           STATISTICS
                        ================================================= */}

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


                        {/* =================================================
                           CALENDAR CARD
                        ================================================= */}

                        <div className="attendance-card">


                            {/* Calendar Header */}

                            <div className="attendance-card-header">

                                <div>

                                    <h3>
                                        Attendance Calendar
                                    </h3>

                                    <p>
                                        Select a date to view attendance details
                                    </p>

                                </div>


                                <button
                                    type="button"
                                    className="refresh-btn"
                                    onClick={refreshAttendance}
                                    disabled={loading}
                                >

                                    {loading
                                        ? "Loading..."
                                        : "↻ Refresh"}

                                </button>

                            </div>


                            {loading ? (

                                <div className="attendance-message">

                                    Loading attendance...

                                </div>

                            ) : (

                                <>


                                    {/* =================================================
                                       CALENDAR
                                    ================================================= */}

                                    <div className="attendance-calendar">


                                        {/* Week Days */}

                                        <div className="calendar-weekdays">

                                            <div>Mon</div>
                                            <div>Tue</div>
                                            <div>Wed</div>
                                            <div>Thu</div>
                                            <div>Fri</div>
                                            <div>Sat</div>
                                            <div>Sun</div>

                                        </div>


                                        {/* Calendar Grid */}

                                        <div className="calendar-grid">

                                            {calendarCells.map(
                                                (day, index) => {

                                                    /*
                                                     * Empty cell
                                                     */

                                                    if (!day) {

                                                        return (

                                                            <div
                                                                key={`empty-${index}`}
                                                                className="calendar-day empty"
                                                            />

                                                        );

                                                    }


                                                    const date =
                                                        formatDate(day);


                                                    const dayAttendance =
                                                        getAttendanceByDate(
                                                            date
                                                        );


                                                    const isSelected =
                                                        selectedDate ===
                                                        date;


                                                    const isToday =
                                                        today ===
                                                        date;


                                                    const isAbsent =
                                                        dayAttendance?.status ===
                                                        "ABSENT";


                                                    return (

                                                        <button
                                                            type="button"
                                                            key={date}
                                                            className={`
                                                                calendar-day
                                                                ${isSelected ? "selected" : ""}
                                                                ${isToday ? "today" : ""}
                                                                ${dayAttendance
                                                                    ? isAbsent
                                                                        ? "absent"
                                                                        : "present"
                                                                    : ""}
                                                            `}
                                                            onClick={() =>
                                                                handleDateClick(
                                                                    day
                                                                )
                                                            }
                                                        >


                                                            {/* Day Number */}

                                                            <span className="calendar-day-number">

                                                                {day}

                                                            </span>


                                                            {/* Attendance Status */}

                                                            {dayAttendance && (

                                                                <span
                                                                    className={
                                                                        isAbsent
                                                                            ? "calendar-status absent-status"
                                                                            : "calendar-status present-status"
                                                                    }
                                                                >

                                                                    {isAbsent
                                                                        ? "Absent"
                                                                        : "Present"}

                                                                </span>

                                                            )}

                                                        </button>

                                                    );

                                                }
                                            )}

                                        </div>


                                        {/* =================================================
                                           LEGEND
                                        ================================================= */}

                                        <div className="calendar-legend">

                                            <div>

                                                <span className="legend-dot present-dot" />

                                                Present

                                            </div>

                                            <div>

                                                <span className="legend-dot absent-dot" />

                                                Absent

                                            </div>

                                            <div>

                                                <span className="legend-dot today-dot" />

                                                Today

                                            </div>

                                        </div>

                                    </div>


                                    {/* =================================================
                                       SELECTED DATE DETAILS
                                    ================================================= */}

                                    <div className="selected-attendance-section">

                                        <div className="selected-attendance-header">

                                            <div>

                                                <h3>
                                                    Attendance Details
                                                </h3>

                                                <p>
                                                    {selectedDate
                                                        ? selectedDate
                                                        : "Select a date from calendar"}
                                                </p>

                                            </div>

                                        </div>


                                        {/* No Date Selected */}

                                        {!selectedDate ? (

                                            <div className="attendance-message">

                                                Select a date to view attendance.

                                            </div>

                                        ) : !selectedAttendance ? (


                                            /* No Attendance */

                                            <div className="no-date-attendance">

                                                <div className="no-date-icon">
                                                    📅
                                                </div>

                                                <h4>
                                                    No Attendance Record
                                                </h4>

                                                <p>
                                                    No attendance was recorded
                                                    for {selectedDate}.
                                                </p>

                                            </div>

                                        ) : (


                                            /* Attendance Details */

                                            <div className="selected-attendance-grid">


                                                {/* Status */}

                                                <div className="selected-detail-card">

                                                    <span>
                                                        Status
                                                    </span>

                                                    <strong
                                                        className={
                                                            selectedAttendance.status ===
                                                            "ABSENT"
                                                                ? "detail-absent"
                                                                : "detail-present"
                                                        }
                                                    >

                                                        {selectedAttendance.status ||
                                                            "PRESENT"}

                                                    </strong>

                                                </div>


                                                {/* Sign In */}

                                                <div className="selected-detail-card">

                                                    <span>
                                                        Sign In
                                                    </span>

                                                    <strong>
                                                        {selectedAttendance.inTime ||
                                                            "--"}
                                                    </strong>

                                                </div>


                                                {/* Sign Out */}

                                                <div className="selected-detail-card">

                                                    <span>
                                                        Sign Out
                                                    </span>

                                                    <strong>
                                                        {selectedAttendance.outTime ||
                                                            "--"}
                                                    </strong>

                                                </div>


                                                {/* Total Hours */}

                                                <div className="selected-detail-card">

                                                    <span>
                                                        Total Hours
                                                    </span>

                                                    <strong>
                                                        {selectedAttendance.totalHrs ||
                                                            "--"}
                                                    </strong>

                                                </div>

                                            </div>

                                        )}

                                    </div>

                                </>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}


export default MyAttendance;