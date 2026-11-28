import React, { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router-dom";
import Sidebar from "../../layouts/Sidebar";
import "./Recruitment.css";
import {
    addJob,
    getJobById
} from "../../api/employeeService";


function JobAdd() {

    const history = useHistory();

    const { id } = useParams();

    const isEdit = Boolean(id);


    const [job, setJob] = useState({
        id: null,
        title: "",
        department: "",
        location: "",
        type: "Full Time",
        experience: "",
        openings: 1,
        status: "Open"
    });


    const [loading, setLoading] = useState(false);

    const [errors, setErrors] = useState({});


    /* =====================================================
       GET JOB DETAILS FOR EDIT
    ===================================================== */

    useEffect(() => {

        if (!isEdit) {
            return;
        }

        setLoading(true);

        getJobById(id)

            .then((res) => {

                console.log(
                    "Job details:",
                    res.data
                );

                const data = res.data;

                setJob({
                    id: data.id || id,
                    title: data.title || "",
                    department: data.department || "",
                    location: data.location || "",
                    type: data.type || "Full Time",
                    experience: data.experience || "",
                    openings: data.openings || 1,
                    status: data.status || "Open"
                });

            })

            .catch((error) => {

                console.error(
                    "Error fetching job:",
                    error
                );

                if (
                    error.response &&
                    error.response.data
                ) {

                    alert(
                        error.response.data.message ||
                        "Unable to load job details"
                    );

                } else {

                    alert(
                        "Unable to load job details"
                    );

                }

                history.push("/jobs");

            })

            .finally(() => {

                setLoading(false);

            });

    }, [id, isEdit, history]);


    /* =====================================================
       HANDLE CHANGE
    ===================================================== */

    const handleChange = (e) => {

        const { name, value } = e.target;

        setJob({
            ...job,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });

    };


    /* =====================================================
       VALIDATION
    ===================================================== */

    const validateForm = () => {

        const newErrors = {};


        if (!job.title.trim()) {

            newErrors.title =
                "Job title is required";

        }


        if (!job.department.trim()) {

            newErrors.department =
                "Department is required";

        }


        if (!job.location.trim()) {

            newErrors.location =
                "Location is required";

        }


        if (!job.experience.trim()) {

            newErrors.experience =
                "Experience is required";

        }


        if (
            !job.openings ||
            Number(job.openings) < 1
        ) {

            newErrors.openings =
                "Openings must be at least 1";

        }


        setErrors(newErrors);


        return (
            Object.keys(newErrors).length === 0
        );

    };


    /* =====================================================
       SUBMIT
       Same API for ADD + UPDATE
    ===================================================== */

    const handleSubmit = (e) => {

        e.preventDefault();


        if (!validateForm()) {

            return;

        }


        setLoading(true);


        const requestData = {

            id: isEdit
                ? Number(id)
                : null,

            title: job.title,

            department: job.department,

            location: job.location,

            type: job.type,

            experience: job.experience,

            openings: Number(job.openings),

            status: job.status

        };


        console.log(
            "Request Data:",
            requestData
        );


        /*
         * Same POST API is used for
         * both Add and Update.
         */

        addJob(requestData)

            .then((res) => {

                console.log(
                    "Job saved successfully:",
                    res.data
                );


                if (isEdit) {

                    alert(
                        "Job updated successfully"
                    );

                } else {

                    alert(
                        "Job added successfully"
                    );

                }


                history.push("/jobs");

            })

            .catch((error) => {

                console.error(
                    "Error saving job:",
                    error
                );


                if (
                    error.response &&
                    error.response.data
                ) {

                    alert(
                        error.response.data.message ||
                        "Unable to save job"
                    );

                } else {

                    alert(
                        "Unable to save job. Please try again."
                    );

                }

            })

            .finally(() => {

                setLoading(false);

            });

    };


    /* =====================================================
       CANCEL
    ===================================================== */

    const handleCancel = () => {

        history.push("/jobs");

    };


    return (

        <div className="hrms-page">

            <Sidebar />


            <div className="hrms-content">


                {/* =================================================
                   HEADER
                ================================================= */}

                <div className="page-header">

                    <div>

                        <h2>

                            {isEdit
                                ? "Edit Job"
                                : "Add Job"
                            }

                        </h2>


                        <p>

                            {isEdit
                                ? "Update job opening details"
                                : "Create a new job opening"
                            }

                        </p>

                    </div>

                </div>


                {/* =================================================
                   FORM CARD
                ================================================= */}

                <div className="settings-card job-form-card">


                    <div className="settings-header">

                        <h3>
                            Job Information
                        </h3>


                        <p>

                            {isEdit
                                ? "Update the details of the job opening."
                                : "Enter the details of the new job opening."
                            }

                        </p>

                    </div>


                    <form onSubmit={handleSubmit}>


                        {/* =================================================
                           FORM BODY
                        ================================================= */}

                        <div className="settings-grid">


                            {/* =================================================
                               JOB TITLE
                            ================================================= */}

                            <div className="form-group">

                                <label>

                                    Job Title

                                    <span className="required">
                                        *
                                    </span>

                                </label>


                                <input
                                    type="text"
                                    name="title"
                                    value={job.title}
                                    onChange={handleChange}
                                    placeholder="Enter job title"
                                />


                                {errors.title && (

                                    <span className="form-error">

                                        {errors.title}

                                    </span>

                                )}

                            </div>


                            {/* =================================================
                               DEPARTMENT
                            ================================================= */}

                            <div className="form-group">

                                <label>

                                    Department

                                    <span className="required">
                                        *
                                    </span>

                                </label>


                                <select
                                    name="department"
                                    value={job.department}
                                    onChange={handleChange}
                                >

                                    <option value="">
                                        Select Department
                                    </option>

                                    <option value="IT">
                                        IT
                                    </option>

                                    <option value="HR">
                                        HR
                                    </option>

                                    <option value="Finance">
                                        Finance
                                    </option>

                                    <option value="Sales">
                                        Sales
                                    </option>

                                    <option value="Marketing">
                                        Marketing
                                    </option>

                                    <option value="Operations">
                                        Operations
                                    </option>

                                </select>


                                {errors.department && (

                                    <span className="form-error">

                                        {errors.department}

                                    </span>

                                )}

                            </div>


                            {/* =================================================
                               LOCATION
                            ================================================= */}

                            <div className="form-group">

                                <label>

                                    Location

                                    <span className="required">
                                        *
                                    </span>

                                </label>


                                <input
                                    type="text"
                                    name="location"
                                    value={job.location}
                                    onChange={handleChange}
                                    placeholder="Enter job location"
                                />


                                {errors.location && (

                                    <span className="form-error">

                                        {errors.location}

                                    </span>

                                )}

                            </div>


                            {/* =================================================
                               JOB TYPE
                            ================================================= */}

                            <div className="form-group">

                                <label>
                                    Job Type
                                </label>


                                <select
                                    name="type"
                                    value={job.type}
                                    onChange={handleChange}
                                >

                                    <option value="Full Time">
                                        Full Time
                                    </option>

                                    <option value="Part Time">
                                        Part Time
                                    </option>

                                    <option value="Contract">
                                        Contract
                                    </option>

                                    <option value="Internship">
                                        Internship
                                    </option>

                                </select>

                            </div>


                            {/* =================================================
                               EXPERIENCE
                            ================================================= */}

                            <div className="form-group">

                                <label>

                                    Experience

                                    <span className="required">
                                        *
                                    </span>

                                </label>


                                <select
                                    name="experience"
                                    value={job.experience}
                                    onChange={handleChange}
                                >

                                    <option value="">
                                        Select Experience
                                    </option>

                                    <option value="0-1 Years">
                                        0-1 Years
                                    </option>

                                    <option value="1-3 Years">
                                        1-3 Years
                                    </option>

                                    <option value="3-5 Years">
                                        3-5 Years
                                    </option>

                                    <option value="4-6 Years">
                                        4-6 Years
                                    </option>

                                    <option value="5-8 Years">
                                        5-8 Years
                                    </option>

                                    <option value="8+ Years">
                                        8+ Years
                                    </option>

                                </select>


                                {errors.experience && (

                                    <span className="form-error">

                                        {errors.experience}

                                    </span>

                                )}

                            </div>


                            {/* =================================================
                               OPENINGS
                            ================================================= */}

                            <div className="form-group">

                                <label>

                                    Number of Openings

                                    <span className="required">
                                        *
                                    </span>

                                </label>


                                <input
                                    type="number"
                                    name="openings"
                                    min="1"
                                    value={job.openings}
                                    onChange={handleChange}
                                    placeholder="Enter number of openings"
                                />


                                {errors.openings && (

                                    <span className="form-error">

                                        {errors.openings}

                                    </span>

                                )}

                            </div>


                            {/* =================================================
                               STATUS
                            ================================================= */}

                            <div className="form-group">

                                <label>
                                    Status
                                </label>


                                <select
                                    name="status"
                                    value={job.status}
                                    onChange={handleChange}
                                >

                                    <option value="Open">
                                        Open
                                    </option>

                                    <option value="Closed">
                                        Closed
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* =================================================
                           FOOTER BUTTONS
                        ================================================= */}

                        <div className="form-footer">


                            <button
                                type="button"
                                className="secondary-button"
                                onClick={handleCancel}
                                disabled={loading}
                            >

                                Cancel

                            </button>


                            <button
                                type="submit"
                                className="primary-button"
                                disabled={loading}
                            >

                                {loading

                                    ? "Saving..."

                                    : isEdit
                                        ? "Update Job"
                                        : "Save Job"

                                }

                            </button>

                        </div>


                    </form>

                </div>

            </div>

        </div>

    );

}


export default JobAdd;
