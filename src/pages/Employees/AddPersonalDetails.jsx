import React, { useEffect, useState } from "react";
import "./AddPersonalDetails.css";
import Sidebar from "../../layouts/Sidebar";

import {
    getPersonalDetail,
    addPersonalDetail,
    getSingleEmployee
} from "../../api/employeeService";


const INITIAL_PERSONAL_DETAILS = {
    // Personal
    bloodGroup: "",
    dateOfBirth: "",
    nationality: "",
    maritalStatus: "",
    marriageDate: "",
    spouse: "",
    religion: "",
    physicallyChallenged: false,
    height: "",
    weight: "",
    identificationMark: "",
    hobby: "",
    caste: "",

    // Address
    street: "",
    city: "",
    state: "",

    // Education
    degree: "",
    educationDuration: "",
    institute: "",
    grade: "",
    highestQualification: "",

    // Employment
    joiningDate: "",
    department: "",
    reportingManager: "",

    // Asset
    assetName: "",
    assetNumber: "",
    assetAssignedDate: "",
    assetStatus: ""
};


const AddPersonalDetails = () => {

    const [employee, setEmployee] = useState(null);

    const [personalDetails, setPersonalDetails] = useState(
        INITIAL_PERSONAL_DETAILS
    );

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);


    // =========================================================
    // GET LOGGED-IN EMPLOYEE + PERSONAL DETAILS
    // =========================================================

    useEffect(() => {

        const loadData = async () => {

            try {

                const [employeeRes, personalRes] = await Promise.all([
                    getSingleEmployee(0),
                    getPersonalDetail(0)
                ]);

                // Employee
                setEmployee(employeeRes?.data || null);


                // Personal details
                const personalData = personalRes?.data;

                if (personalData) {

                    setPersonalDetails({
                        ...INITIAL_PERSONAL_DETAILS,
                        ...personalData,

                        dateOfBirth:
                            personalData.dateOfBirth || "",

                        marriageDate:
                            personalData.marriageDate || "",

                        joiningDate:
                            personalData.joiningDate || "",

                        assetAssignedDate:
                            personalData.assetAssignedDate || "",

                        physicallyChallenged:
                            personalData.physicallyChallenged ?? false
                    });

                } else {

                    setPersonalDetails(INITIAL_PERSONAL_DETAILS);

                }

            } catch (error) {

                console.error("API Error:", error);

            } finally {

                setLoading(false);

            }

        };


        loadData();

    }, []);


    // =========================================================
    // INPUT CHANGE
    // =========================================================

    const handleChange = (e) => {

        const {
            name,
            value,
            type,
            checked
        } = e.target;


        setPersonalDetails((prev) => ({
            ...prev,

            [name]:
                type === "checkbox"
                    ? checked
                    : value
        }));

    };


    // =========================================================
    // SUBMIT
    // =========================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!employee?.id) {

            alert("Employee details not found.");

            return;

        }


        setSaving(true);


        try {

            const payload = {

                // =================================================
                // USER
                // =================================================

                userId: employee.id,


                // =================================================
                // PERSONAL
                // =================================================

                bloodGroup:
                    personalDetails.bloodGroup,

                dateOfBirth:
                    personalDetails.dateOfBirth || null,

                nationality:
                    personalDetails.nationality,

                maritalStatus:
                    personalDetails.maritalStatus,

                marriageDate:
                    personalDetails.marriageDate || null,

                spouse:
                    personalDetails.spouse,

                religion:
                    personalDetails.religion,

                physicallyChallenged:
                    personalDetails.physicallyChallenged,

                height:
                    personalDetails.height,

                weight:
                    personalDetails.weight,

                identificationMark:
                    personalDetails.identificationMark,

                hobby:
                    personalDetails.hobby,

                caste:
                    personalDetails.caste,


                // =================================================
                // ADDRESS
                // =================================================

                street:
                    personalDetails.street,

                city:
                    personalDetails.city,

                state:
                    personalDetails.state,


                // =================================================
                // EDUCATION
                // =================================================

                degree:
                    personalDetails.degree,

                educationDuration:
                    personalDetails.educationDuration,

                institute:
                    personalDetails.institute,

                grade:
                    personalDetails.grade,

                highestQualification:
                    personalDetails.highestQualification,


                // =================================================
                // EMPLOYMENT
                // =================================================

                joiningDate:
                    personalDetails.joiningDate || null,

                department:
                    personalDetails.department,

                reportingManager:
                    personalDetails.reportingManager,


                // =================================================
                // ASSET
                // =================================================

                assetName:
                    personalDetails.assetName,

                assetNumber:
                    personalDetails.assetNumber,

                assetAssignedDate:
                    personalDetails.assetAssignedDate || null,

                assetStatus:
                    personalDetails.assetStatus

            };


            console.log(
                "Personal Details Payload:",
                payload
            );


            const response = await addPersonalDetail(payload);


            // If backend returns saved object
            if (response?.data) {

                setPersonalDetails((prev) => ({
                    ...prev,
                    ...response.data
                }));

            }


            alert(
                "Personal details saved successfully!"
            );


        } catch (error) {

            console.error(
                "Add Personal Details Error:",
                error
            );


            alert(
                error?.response?.data?.message ||
                error?.response?.data ||
                "Failed to save details."
            );

        } finally {

            setSaving(false);

        }

    };


    // =========================================================
    // RESET
    // =========================================================

    const handleReset = () => {

        setPersonalDetails({
            ...INITIAL_PERSONAL_DETAILS
        });

    };


    // =========================================================
    // LOADING
    // =========================================================

    if (loading) {

        return (

            <div className="container-fluid add-personal-page">

                <div className="row">

                    <div className="col-md-2 p-0 add-personal-sidebar">

                        <Sidebar />

                    </div>


                    <div className="col-md-10 add-personal-main">

                        <div className="personal-loading">

                            Loading employee details...

                        </div>

                    </div>

                </div>

            </div>

        );

    }


    // =========================================================
    // RETURN
    // =========================================================

    return (

        <div className="container-fluid add-personal-page">

            <div className="row">


                {/* =================================================
                    SIDEBAR
                ================================================= */}

                <div className="col-md-2 p-0 add-personal-sidebar">

                    <Sidebar />

                </div>


                {/* =================================================
                    MAIN CONTENT
                ================================================= */}

                <div className="col-md-10 add-personal-main">


                    {/* =================================================
                        HEADER
                    ================================================= */}

                    <div className="add-personal-header">

                        <div>

                            <h1>
                                Personal Details
                            </h1>

                            <p>
                                Add employee personal,
                                education, employment and asset information
                            </p>

                        </div>

                    </div>


                    {/* =================================================
                        EMPLOYEE INFORMATION
                    ================================================= */}

                    <div className="add-personal-card employee-basic-card">

                        <div className="add-personal-card-title">

                            EMPLOYEE INFORMATION

                        </div>


                        <div className="add-personal-grid">


                            {/* EMPLOYEE ID */}

                            <div className="form-group">

                                <label>
                                    Employee ID
                                </label>

                                <input
                                    type="text"
                                    value={employee?.id || ""}
                                    disabled
                                />

                            </div>


                            {/* NAME */}

                            <div className="form-group">

                                <label>
                                    Name
                                </label>

                                <input
                                    type="text"
                                    value={employee?.name || ""}
                                    disabled
                                />

                            </div>


                            {/* EMAIL */}

                            <div className="form-group">

                                <label>
                                    Email
                                </label>

                                <input
                                    type="text"
                                    value={employee?.email || ""}
                                    disabled
                                />

                            </div>


                            {/* MOBILE */}

                            <div className="form-group">

                                <label>
                                    Mobile
                                </label>

                                <input
                                    type="text"
                                    value={employee?.mobile || ""}
                                    disabled
                                />

                            </div>

                        </div>

                    </div>


                    <form onSubmit={handleSubmit}>


                        {/* =================================================
                            PERSONAL INFORMATION
                        ================================================= */}

                        <div className="add-personal-card">

                            <div className="add-personal-card-title">

                                PERSONAL INFORMATION

                            </div>


                            <div className="add-personal-grid">


                                {/* BLOOD GROUP */}

                                <div className="form-group">

                                    <label>
                                        Blood Group
                                    </label>

                                    <select
                                        name="bloodGroup"
                                        value={personalDetails.bloodGroup}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select Blood Group
                                        </option>

                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>

                                    </select>

                                </div>


                                {/* DATE OF BIRTH */}

                                <div className="form-group">

                                    <label>
                                        Date of Birth
                                    </label>

                                    <input
                                        type="date"
                                        name="dateOfBirth"
                                        value={personalDetails.dateOfBirth}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* NATIONALITY */}

                                <div className="form-group">

                                    <label>
                                        Nationality
                                    </label>

                                    <input
                                        type="text"
                                        name="nationality"
                                        placeholder="Enter nationality"
                                        value={personalDetails.nationality}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* MARITAL STATUS */}

                                <div className="form-group">

                                    <label>
                                        Marital Status
                                    </label>

                                    <select
                                        name="maritalStatus"
                                        value={personalDetails.maritalStatus}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select Marital Status
                                        </option>

                                        <option value="Single">
                                            Single
                                        </option>

                                        <option value="Married">
                                            Married
                                        </option>

                                        <option value="Divorced">
                                            Divorced
                                        </option>

                                        <option value="Widowed">
                                            Widowed
                                        </option>

                                    </select>

                                </div>


                                {/* MARRIAGE DATE */}

                                <div className="form-group">

                                    <label>
                                        Marriage Date
                                    </label>

                                    <input
                                        type="date"
                                        name="marriageDate"
                                        value={personalDetails.marriageDate}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* SPOUSE */}

                                <div className="form-group">

                                    <label>
                                        Spouse
                                    </label>

                                    <input
                                        type="text"
                                        name="spouse"
                                        placeholder="Enter spouse name"
                                        value={personalDetails.spouse}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* RELIGION */}

                                <div className="form-group">

                                    <label>
                                        Religion
                                    </label>

                                    <input
                                        type="text"
                                        name="religion"
                                        placeholder="Enter religion"
                                        value={personalDetails.religion}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* HEIGHT */}

                                <div className="form-group">

                                    <label>
                                        Height
                                    </label>

                                    <input
                                        type="text"
                                        name="height"
                                        placeholder="e.g. 172 cm"
                                        value={personalDetails.height}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* WEIGHT */}

                                <div className="form-group">

                                    <label>
                                        Weight
                                    </label>

                                    <input
                                        type="text"
                                        name="weight"
                                        placeholder="e.g. 70 kg"
                                        value={personalDetails.weight}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* IDENTIFICATION MARK */}

                                <div className="form-group">

                                    <label>
                                        Identification Mark
                                    </label>

                                    <input
                                        type="text"
                                        name="identificationMark"
                                        placeholder="Enter identification mark"
                                        value={personalDetails.identificationMark}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* HOBBY */}

                                <div className="form-group">

                                    <label>
                                        Hobby
                                    </label>

                                    <input
                                        type="text"
                                        name="hobby"
                                        placeholder="e.g. Playing chess"
                                        value={personalDetails.hobby}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* CASTE */}

                                <div className="form-group">

                                    <label>
                                        Caste
                                    </label>

                                    <input
                                        type="text"
                                        name="caste"
                                        placeholder="Enter caste"
                                        value={personalDetails.caste}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>


                            {/* PHYSICALLY CHALLENGED */}

                            <div className="personal-checkbox-section">

                                <label className="personal-checkbox">

                                    <input
                                        type="checkbox"
                                        name="physicallyChallenged"
                                        checked={
                                            personalDetails.physicallyChallenged
                                        }
                                        onChange={handleChange}
                                    />

                                    <span>
                                        Physically Challenged
                                    </span>

                                </label>

                            </div>

                        </div>


                        {/* =================================================
                            ADDRESS INFORMATION
                        ================================================= */}

                        <div className="add-personal-card">

                            <div className="add-personal-card-title">

                                ADDRESS INFORMATION

                            </div>


                            <div className="add-personal-grid">


                                {/* STREET */}

                                <div className="form-group">

                                    <label>
                                        Street
                                    </label>

                                    <input
                                        type="text"
                                        name="street"
                                        placeholder="Enter street address"
                                        value={ personalDetails.street  }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* CITY */}

                                <div className="form-group">

                                    <label>
                                        City
                                    </label>

                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="e.g. New York"
                                        value={
                                            personalDetails.city
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* STATE */}

                                <div className="form-group">

                                    <label>
                                        State
                                    </label>

                                    <input
                                        type="text"
                                        name="state"
                                        placeholder="e.g. NY"
                                        value={
                                            personalDetails.state
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            EDUCATION INFORMATION
                        ================================================= */}

                        <div className="add-personal-card">

                            <div className="add-personal-card-title">

                                EDUCATION INFORMATION

                            </div>


                            <div className="add-personal-grid">


                                {/* DEGREE */}

                                <div className="form-group">

                                    <label>
                                        Degree
                                    </label>

                                    <input
                                        type="text"
                                        name="degree"
                                        placeholder="e.g. MCA"
                                        value={personalDetails.degree}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* EDUCATION DURATION */}

                                <div className="form-group">

                                    <label>
                                        Education Duration
                                    </label>

                                    <input
                                        type="text"
                                        name="educationDuration"
                                        placeholder="e.g. 2010 - 2013"
                                        value={
                                            personalDetails.educationDuration
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* INSTITUTE */}

                                <div className="form-group">

                                    <label>
                                        Institute
                                    </label>

                                    <input
                                        type="text"
                                        name="institute"
                                        placeholder="Enter institute name"
                                        value={
                                            personalDetails.institute
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* GRADE */}

                                <div className="form-group">

                                    <label>
                                        Grade
                                    </label>

                                    <input
                                        type="text"
                                        name="grade"
                                        placeholder="e.g. 8.2 CGPA"
                                        value={
                                            personalDetails.grade
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* HIGHEST QUALIFICATION */}

                                <div className="form-group">

                                    <label>
                                        Highest Qualification
                                    </label>

                                    <input
                                        type="text"
                                        name="highestQualification"
                                        placeholder="e.g. Master's Degree"
                                        value={
                                            personalDetails.highestQualification
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            EMPLOYMENT INFORMATION
                        ================================================= */}

                        <div className="add-personal-card">

                            <div className="add-personal-card-title">

                                EMPLOYMENT INFORMATION

                            </div>


                            <div className="add-personal-grid">


                                {/* JOINING DATE */}

                                <div className="form-group">

                                    <label>
                                        Joining Date
                                    </label>

                                    <input
                                        type="date"
                                        name="joiningDate"
                                        value={
                                            personalDetails.joiningDate
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* DEPARTMENT */}

                                <div className="form-group">

                                    <label>
                                        Department
                                    </label>

                                    <input
                                        type="text"
                                        name="department"
                                        placeholder="e.g. IT"
                                        value={
                                            personalDetails.department
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* REPORTING MANAGER */}

                                <div className="form-group">

                                    <label>
                                        Reporting Manager
                                    </label>

                                    <input
                                        type="text"
                                        name="reportingManager"
                                        placeholder="Enter reporting manager"
                                        value={
                                            personalDetails.reportingManager
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            ASSET INFORMATION
                        ================================================= */}

                        <div className="add-personal-card">

                            <div className="add-personal-card-title">

                                ASSET INFORMATION

                            </div>


                            <div className="add-personal-grid">


                                {/* ASSET NAME */}

                                <div className="form-group">

                                    <label>
                                        Asset Name
                                    </label>

                                    <input
                                        type="text"
                                        name="assetName"
                                        placeholder="e.g. Laptop"
                                        value={
                                            personalDetails.assetName
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* ASSET NUMBER */}

                                <div className="form-group">

                                    <label>
                                        Asset Number
                                    </label>

                                    <input
                                        type="text"
                                        name="assetNumber"
                                        placeholder="e.g. LAP-001"
                                        value={
                                            personalDetails.assetNumber
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* ASSET ASSIGNED DATE */}

                                <div className="form-group">

                                    <label>
                                        Asset Assigned Date
                                    </label>

                                    <input
                                        type="date"
                                        name="assetAssignedDate"
                                        value={
                                            personalDetails.assetAssignedDate
                                        }
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* ASSET STATUS */}

                                <div className="form-group">

                                    <label>
                                        Asset Status
                                    </label>

                                    <select
                                        name="assetStatus"
                                        value={
                                            personalDetails.assetStatus
                                        }
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select Asset Status
                                        </option>

                                        <option value="ASSIGNED">
                                            Assigned
                                        </option>

                                        <option value="RETURNED">
                                            Returned
                                        </option>

                                        <option value="DAMAGED">
                                            Damaged
                                        </option>

                                        <option value="LOST">
                                            Lost
                                        </option>

                                    </select>

                                </div>

                            </div>

                        </div>


                        {/* =================================================
                            BUTTONS
                        ================================================= */}

                        <div className="personal-form-buttons">

                            <button
                                type="button"
                                className="personal-cancel-btn"
                                onClick={handleReset}
                                disabled={saving}
                            >
                                Reset
                            </button>


                            <button
                                type="submit"
                                className="personal-save-btn"
                                disabled={saving}
                            >

                                {saving
                                    ? "Saving..."
                                    : "Save Personal Details"
                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

};


export default AddPersonalDetails;
