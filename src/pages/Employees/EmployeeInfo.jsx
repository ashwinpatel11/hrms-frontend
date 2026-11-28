import React, { useEffect, useRef, useState } from "react";
import "./EmployeeInfo.css";
import Sidebar from "../../layouts/Sidebar";
import {
    getPersonalDetail,
    getSingleEmployee
} from "../../api/employeeService";
import { Link } from "react-router-dom/cjs/react-router-dom.min";

const EmployeeInfo = () => {

    // =================================================
    // USERNAME
    // =================================================

    const existName = localStorage.getItem("username") || "User";

    const username = existName
        .toLowerCase()
        .split(" ")
        .map(
            word =>
                word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ");


    // =================================================
    // EMPLOYEE DATA
    // =================================================

    const [employee, setEmployee] = useState(null);
    const [personalDetail, setPersonalDetail] = useState(null);


    // =================================================
    // GET EMPLOYEE + PERSONAL DETAILS
    // =================================================

  useEffect(() => {

   

    Promise.all([
        getSingleEmployee(0),
        getPersonalDetail(0)
    ])
        .then(([employeeRes, personalRes]) => {

            console.log("Employee:", employeeRes.data);
            console.log("Personal Details:", personalRes.data);

            setEmployee(employeeRes.data);
            setPersonalDetail(personalRes.data);

        })
        .catch((error) => {

            console.error(
                "Get Employee Details Error:",
                error
            );

        });

}, []);


    // =================================================
    // ACTIVE LEFT MENU
    // =================================================

    const [activeSection, setActiveSection] = useState("personal");


    // =================================================
    // SECTION REFS
    // =================================================

    const profileRef = useRef(null);
    const personalRef = useRef(null);
    const addressRef = useRef(null);
    const educationRef = useRef(null);

    const bankAccountRef = useRef(null);
    const pfAccountRef = useRef(null);
    const otherIdRef = useRef(null);


    // =================================================
    // SCROLL FUNCTION
    // =================================================

    const scrollToSection = (ref) => {

        if (ref.current) {

            ref.current.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    };


    // =================================================
    // LEFT MENU CLICK
    // =================================================

    const handleSectionChange = (section) => {

        setActiveSection(section);

        if (section === "personal") {

            setTimeout(() => {
                scrollToSection(profileRef);
            }, 50);

        }

    };


    // =================================================
    // RETURN
    // =================================================

    return (

        <div className="container-fluid employee-info-page">

            <div className="row employee-info-page-row">


                {/* =================================================
                   SIDEBAR
                ================================================= */}

                <div className="col-md-2 p-0 employee-info-sidebar">

                    <Sidebar />

                </div>


                {/* =================================================
                   MAIN
                ================================================= */}

                <div className="col-md-10 p-0 employee-info-main-wrapper">


                    {/* =================================================
                       TOP HEADER
                    ================================================= */}

                    <div className="employee-info-top-header">
                    </div>


                    {/* =================================================
                       PAGE CONTENT
                    ================================================= */}

                    <div className="employee-info-page-container">


                        {/* =================================================
                           PAGE HEADER
                        ================================================= */}

                        <div className="employee-info-page-header">

                            <div>

                                <h1>
                                    Employee Information
                                </h1>

                                <p>
                                    View employee personal and professional information
                                </p>

                            </div>

                        </div>


                        {/* =================================================
                           INFORMATION CONTENT
                        ================================================= */}

                        <div className="employee-info-content">


                            {/* =================================================
                               LEFT INFORMATION MENU
                            ================================================= */}

                            <div className="employee-info-left">


                                {/* PERSONAL */}

                                <div
                                    className={`employee-info-left-item ${
                                        activeSection === "personal"
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleSectionChange("personal")
                                    }
                                >

                                    <span>
                                        Personal
                                    </span>


                                    <Link
                                        to="/add-personal-details"
                                        className="employee-info-edit-btn"
                                        onClick={(e) =>
                                            e.stopPropagation()
                                        }
                                    >
                                        ✎ Edit
                                    </Link>

                                </div>


                                {/* ACCOUNTS & STATUTORY */}

                                <div
                                    className={`employee-info-left-item ${
                                        activeSection === "accounts"
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleSectionChange("accounts")
                                    }
                                >

                                    <span>
                                        Accounts & Statutory
                                    </span>

                                </div>


                                {/* FAMILY */}

                                <div
                                    className={`employee-info-left-item ${
                                        activeSection === "family"
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleSectionChange("family")
                                    }
                                >

                                    <span>
                                        Family
                                    </span>

                                </div>


                                {/* EMPLOYMENT & JOB */}

                                <div
                                    className={`employee-info-left-item ${
                                        activeSection === "employment"
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleSectionChange("employment")
                                    }
                                >

                                    <span>
                                        Employment & Job
                                    </span>

                                </div>


                                {/* ASSETS */}

                                <div
                                    className={`employee-info-left-item ${
                                        activeSection === "assets"
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleSectionChange("assets")
                                    }
                                >

                                    <span>
                                        Assets
                                    </span>

                                </div>

                            </div>


                            {/* =================================================
                               RIGHT CONTENT
                            ================================================= */}

                            <div className="employee-info-main">


                                {/* =================================================
                                   PERSONAL SECTION
                                ================================================= */}

                                {activeSection === "personal" && (

                                    <>

                                        {/* JUMP TO */}

                                        <div className="employee-info-tabs">

                                            <span className="employee-info-jump">
                                                JUMP TO
                                            </span>

                                            <span
                                                className="employee-info-tab active"
                                                onClick={() =>
                                                    scrollToSection(profileRef)
                                                }
                                            >
                                                Profile
                                            </span>

                                            <span
                                                className="employee-info-tab"
                                                onClick={() =>
                                                    scrollToSection(personalRef)
                                                }
                                            >
                                                Personal
                                            </span>

                                            <span
                                                className="employee-info-tab"
                                                onClick={() =>
                                                    scrollToSection(addressRef)
                                                }
                                            >
                                                Address
                                            </span>

                                            <span
                                                className="employee-info-tab"
                                                onClick={() =>
                                                    scrollToSection(educationRef)
                                                }
                                            >
                                                Education
                                            </span>

                                        </div>


                                        {/* =================================================
                                           PROFILE
                                        ================================================= */}

                                        <div
                                            ref={profileRef}
                                            className="employee-info-card"
                                        >

                                            <div className="employee-info-card-title">
                                                PROFILE
                                            </div>

                                            <div className="employee-info-collapse">
                                                ⌃
                                            </div>


                                            <div className="employee-info-profile-content">


                                                {/* PHOTO */}

                                                <div className="employee-info-photo">

                                                    <div className="employee-info-person-icon">
                                                        👤
                                                    </div>

                                                </div>


                                                {/* DETAILS */}

                                                <div className="employee-info-profile-details">


                                                    {/* NAME */}

                                                    <div className="employee-info-detail name">

                                                        <label>
                                                            Name
                                                        </label>

                                                        <div>
                                                            {employee?.name || username}
                                                        </div>

                                                    </div>


                                                    {/* EMPLOYEE ID + EMAIL */}

                                                    <div className="employee-info-detail-row">

                                                        <div className="employee-info-detail">

                                                            <label>
                                                                Employee ID
                                                            </label>

                                                            <div>
                                                                {employee?.id || "—"}
                                                            </div>

                                                        </div>


                                                        <div className="employee-info-detail">

                                                            <label>
                                                                Company Email
                                                            </label>

                                                            <div className="employee-info-email">
                                                                {employee?.email || "—"}
                                                            </div>

                                                        </div>

                                                    </div>


                                                    {/* CONTACT + EXTENSION */}

                                                    <div className="employee-info-detail-row">

                                                        <div className="employee-info-detail">

                                                            <label>
                                                                Primary Contact No.
                                                            </label>

                                                            <div>

                                                                {employee?.mobile || "—"}

                                                                <span className="employee-info-eye">
                                                                    ◉
                                                                </span>

                                                            </div>

                                                        </div>


                                                        

                                                    </div>

                                                </div>

                                            </div>

                                        </div>


                                        {/* =================================================
                                           PERSONAL
                                        ================================================= */}

                                        <div
                                            ref={personalRef}
                                            className="employee-info-card"
                                        >

                                            <div className="employee-info-card-title">
                                                PERSONAL
                                            </div>

                                            <div className="employee-info-collapse">
                                                ⌃
                                            </div>


                                            <div className="employee-info-grid">


                                                {/* BLOOD GROUP */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Blood Group
                                                    </label>

                                                    <div>
                                                        {personalDetail?.bloodGroup || "—"}

                                                        <span className="employee-info-eye">
                                                            ◉
                                                        </span>
                                                    </div>

                                                </div>


                                                {/* DATE OF BIRTH */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Date of Birth
                                                    </label>

                                                    <div>
                                                        {personalDetail?.dateOfBirth || "—"}

                                                        <span className="employee-info-eye">
                                                            ◉
                                                        </span>
                                                    </div>

                                                </div>


                                                {/* NATIONALITY */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Nationality
                                                    </label>

                                                    <div>
                                                        {personalDetail?.nationality || "—"}
                                                    </div>

                                                </div>


                                                {/* MARITAL STATUS */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Marital Status
                                                    </label>

                                                    <div>
                                                        {personalDetail?.maritalStatus || "—"}

                                                        <span className="employee-info-eye">
                                                            ◉
                                                        </span>
                                                    </div>

                                                </div>


                                                {/* MARRIAGE DATE */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Marriage Date
                                                    </label>

                                                    <div>
                                                        {personalDetail?.marriageDate || "—"}

                                                        <span className="employee-info-eye">
                                                            ◉
                                                        </span>
                                                    </div>

                                                </div>


                                                {/* SPOUSE */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Spouse
                                                    </label>

                                                    <div>
                                                        {personalDetail?.spouse || "—"}
                                                    </div>

                                                </div>


                                                {/* RELIGION */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Religion
                                                    </label>

                                                    <div>
                                                        {personalDetail?.religion || "—"}
                                                    </div>

                                                </div>


                                                {/* PHYSICALLY CHALLENGED */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Physically Challenged
                                                    </label>

                                                    <div>
                                                        {personalDetail?.physicallyChallenged
                                                            ? "Yes"
                                                            : "No"}
                                                    </div>

                                                </div>


                                                {/* HEIGHT */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Height
                                                    </label>

                                                    <div>
                                                        {personalDetail?.height || "—"}

                                                        <span className="employee-info-eye">
                                                            ◉
                                                        </span>
                                                    </div>

                                                </div>


                                                {/* WEIGHT */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Weight
                                                    </label>

                                                    <div>
                                                        {personalDetail?.weight || "—"}

                                                        <span className="employee-info-eye">
                                                            ◉
                                                        </span>
                                                    </div>

                                                </div>


                                                {/* IDENTIFICATION MARK */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Identification Mark
                                                    </label>

                                                    <div>
                                                        {personalDetail?.identificationMark || "—"}
                                                    </div>

                                                </div>


                                                {/* HOBBY */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Hobby
                                                    </label>

                                                    <div>
                                                        {personalDetail?.hobby || "—"}
                                                    </div>

                                                </div>


                                                {/* CASTE */}

                                                <div className="employee-info-detail">

                                                    <label>
                                                        Caste
                                                    </label>

                                                    <div>
                                                        {personalDetail?.caste || "—"}
                                                    </div>

                                                </div>

                                            </div>

                                        </div>


                                        {/* =================================================
                                           ADDRESS
                                        ================================================= */}

                                        <div
                                            ref={addressRef}
                                            className="employee-info-card"
                                        >

                                            <div className="employee-info-card-title">
                                                ADDRESS
                                            </div>

                                            <div className="employee-info-collapse">
                                                ⌃
                                            </div>


                                            <select className="employee-info-address-select">

                                                <option>
                                                    Contact Address
                                                </option>

                                            </select>


                                            <div className="employee-info-grid">

                                                <div className="employee-info-detail">
                                                    <label>Street</label>
                                                    <div> {personalDetail?.street || "—"}</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>City</label>
                                                    <div> {personalDetail?.city || "—"}</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>State</label>
                                                    <div> {personalDetail?.state || "—"}</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>Country</label>
                                                    <div> {personalDetail?.country || "—"}</div>
                                                </div>
                                            </div>

                                        </div>


                                        {/* =================================================
                                           EDUCATION
                                        ================================================= */}

                                        <div
                                            ref={educationRef}
                                            className="employee-info-card"
                                        >

                                            <div className="employee-info-card-title">
                                                EDUCATION
                                            </div>

                                            <div className="employee-info-collapse">
                                                ⌃
                                            </div>


                                            <div className="employee-info-grid">


                                                <div className="employee-info-detail">

                                                    <label>
                                                        Degree
                                                    </label>

                                                    <div>
                                                        {personalDetail?.degree || "—"}
                                                    </div>

                                                </div>


                                                <div className="employee-info-detail">

                                                    <label>
                                                        Education Duration
                                                    </label>

                                                    <div>
                                                        {personalDetail?.educationDuration || "—"}
                                                    </div>

                                                </div>


                                                <div className="employee-info-detail">

                                                    <label>
                                                        Institute
                                                    </label>

                                                    <div>
                                                        {personalDetail?.institute || "—"}
                                                    </div>

                                                </div>


                                                <div className="employee-info-detail">

                                                    <label>
                                                        Grade
                                                    </label>

                                                    <div>
                                                        {personalDetail?.grade || "—"}
                                                    </div>

                                                </div>


                                                <div className="employee-info-detail">

                                                    <label>
                                                        Highest Qualification
                                                    </label>

                                                    <div>
                                                        {personalDetail?.highestQualification || "—"}
                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    </>

                                )}


                                {/* =================================================
                                   ACCOUNTS & STATUTORY
                                ================================================= */}

                                {activeSection === "accounts" && (

                                    <>

                                        <div className="employee-info-tabs">

                                            <span className="employee-info-jump">
                                                JUMP TO
                                            </span>

                                            <span
                                                className="employee-info-tab active"
                                                onClick={() =>
                                                    scrollToSection(bankAccountRef)
                                                }
                                            >
                                                Bank Account
                                            </span>

                                            <span
                                                className="employee-info-tab"
                                                onClick={() =>
                                                    scrollToSection(pfAccountRef)
                                                }
                                            >
                                                PF Account
                                            </span>

                                            <span
                                                className="employee-info-tab"
                                                onClick={() =>
                                                    scrollToSection(otherIdRef)
                                                }
                                            >
                                                Other ID
                                            </span>

                                        </div>


                                        <div
                                            ref={bankAccountRef}
                                            className="employee-info-card"
                                        >

                                            <div className="employee-info-card-title">
                                                BANK ACCOUNT
                                            </div>

                                            <div className="employee-info-collapse">
                                                ⌃
                                            </div>

                                            <div className="employee-info-grid">

                                                <div className="employee-info-detail">
                                                    <label>Bank Name</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>Account Number</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>Account Holder Name</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>IFSC Code</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>Branch</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>Account Type</label>
                                                    <div>—</div>
                                                </div>

                                            </div>

                                        </div>


                                        <div
                                            ref={pfAccountRef}
                                            className="employee-info-card"
                                        >

                                            <div className="employee-info-card-title">
                                                PF ACCOUNT
                                            </div>

                                            <div className="employee-info-collapse">
                                                ⌃
                                            </div>

                                            <div className="employee-info-grid">

                                                <div className="employee-info-detail">
                                                    <label>PF Account Number</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>UAN Number</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>PF Joining Date</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>PF Contribution</label>
                                                    <div>—</div>
                                                </div>

                                            </div>

                                        </div>


                                        <div
                                            ref={otherIdRef}
                                            className="employee-info-card"
                                        >

                                            <div className="employee-info-card-title">
                                                OTHER ID
                                            </div>

                                            <div className="employee-info-collapse">
                                                ⌃
                                            </div>

                                            <div className="employee-info-grid">

                                                <div className="employee-info-detail">
                                                    <label>Aadhaar Number</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>PAN Number</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>Passport Number</label>
                                                    <div>—</div>
                                                </div>

                                                <div className="employee-info-detail">
                                                    <label>Driving License</label>
                                                    <div>—</div>
                                                </div>

                                            </div>

                                        </div>

                                    </>

                                )}


                                {/* =================================================
                                   FAMILY
                                ================================================= */}

                                {activeSection === "family" && (

                                    <div className="employee-info-card">

                                        <div className="employee-info-card-title">
                                            FAMILY
                                        </div>

                                        <div className="employee-info-collapse">
                                            ⌃
                                        </div>

                                        <div className="employee-info-grid">

                                            <div className="employee-info-detail">
                                                <label>Family Member Name</label>
                                                <div>—</div>
                                            </div>

                                            <div className="employee-info-detail">
                                                <label>Relationship</label>
                                                <div>—</div>
                                            </div>

                                            <div className="employee-info-detail">
                                                <label>Contact Number</label>
                                                <div>—</div>
                                            </div>

                                        </div>

                                    </div>

                                )}


                                {/* =================================================
                                   EMPLOYMENT & JOB
                                ================================================= */}

                                {activeSection === "employment" && (

                                    <div className="employee-info-card">

                                        <div className="employee-info-card-title">
                                            EMPLOYMENT & JOB
                                        </div>

                                        <div className="employee-info-collapse">
                                            ⌃
                                        </div>

                                        <div className="employee-info-grid">


                                            {/* JOINING DATE */}

                                            <div className="employee-info-detail">

                                                <label>
                                                    Joining Date
                                                </label>

                                                <div>
                                                    {personalDetail?.joiningDate || "—"}
                                                </div>

                                            </div>


                                            {/* DEPARTMENT */}

                                            <div className="employee-info-detail">

                                                <label>
                                                    Department
                                                </label>

                                                <div>
                                                    {personalDetail?.department || "—"}
                                                </div>

                                            </div>


                                            {/* REPORTING MANAGER */}

                                            <div className="employee-info-detail">

                                                <label>
                                                    Reporting Manager
                                                </label>

                                                <div>
                                                    {personalDetail?.reportingManager || "—"}
                                                </div>

                                            </div>


                                            {/* DESIGNATION */}

                                            <div className="employee-info-detail">

                                                <label>
                                                    Designation
                                                </label>

                                                <div>
                                                    {employee?.designation || "—"}
                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                )}


                                {/* =================================================
                                   ASSETS
                                ================================================= */}

                                {activeSection === "assets" && (

                                    <div className="employee-info-card">

                                        <div className="employee-info-card-title">
                                            ASSETS
                                        </div>

                                        <div className="employee-info-collapse">
                                            ⌃
                                        </div>

                                        <div className="employee-info-grid">


                                            {/* ASSET NAME */}

                                            <div className="employee-info-detail">

                                                <label>
                                                    Asset Name
                                                </label>

                                                <div>
                                                    {personalDetail?.assetName || "—"}
                                                </div>

                                            </div>


                                            {/* ASSET NUMBER */}

                                            <div className="employee-info-detail">

                                                <label>
                                                    Asset Number
                                                </label>

                                                <div>
                                                    {personalDetail?.assetNumber || "—"}
                                                </div>

                                            </div>


                                            {/* ASSIGNED DATE */}

                                            <div className="employee-info-detail">

                                                <label>
                                                    Assigned Date
                                                </label>

                                                <div>
                                                    {personalDetail?.assetAssignedDate || "—"}
                                                </div>

                                            </div>


                                            {/* STATUS */}

                                            <div className="employee-info-detail">

                                                <label>
                                                    Status
                                                </label>

                                                <div>
                                                    {personalDetail?.assetStatus || "—"}
                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default EmployeeInfo;
