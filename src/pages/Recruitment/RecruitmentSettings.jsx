import React, { useState } from "react";
import Sidebar from "../../layouts/Sidebar";
import "./Recruitment.css";
import { saveSettings } from "../../api/employeeService";

function RecruitmentSettings() {

    const [settings, setSettings] = useState({

        emailNotification: true,

        interviewReminder: true,

        candidateNotification: true,

        autoReject: false,

        defaultJobType: "Full Time",

        defaultLocation: "Mumbai",

        defaultExperience: "3-5 Years"

    });


    const handleToggle = (field) => {

        setSettings({
            ...settings,
            [field]: !settings[field]
        });

    };


    const handleChange = (e) => {

        setSettings({
            ...settings,
            [e.target.name]: e.target.value
        });

    };


    const handleSave = () => {

        console.log(  "Recruitment Settings:", settings);
         saveSettings(settings)
                    .then((response) => {
                        console.log("Recruitment Response:",response.data);
                        alert("Recruitment settings saved successfully.");
        
                    })
                    .catch((error) => {
                        console.log("Status:",error.response?.status);
                        console.log("Response:",  error.response?.data );
                        alert( error.response?.data || "Failed to save recruitment settings");
        
                    })

    };


    return (

        <div className="hrms-page">

            <Sidebar />


            <div className="hrms-content">

                {/* HEADER */}

                <div className="page-header">

                    <div>

                        <h2>
                            Recruitment Settings
                        </h2>

                        <p>
                            Configure recruitment and candidate management settings
                        </p>

                    </div>

                </div>


                {/* GENERAL SETTINGS */}

                <div className="settings-card">

                    <div className="settings-header">

                        <h3>
                            General Settings
                        </h3>

                        <p>
                            Configure default values for new job openings.
                        </p>

                    </div>


                    <div className="settings-grid">

                        <div className="form-group">

                            <label>
                                Default Job Type
                            </label>

                            <select
                                name="defaultJobType"
                                value={
                                    settings.defaultJobType
                                }
                                onChange={
                                    handleChange
                                }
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


                        <div className="form-group">

                            <label>
                                Default Location
                            </label>

                            <input
                                type="text"
                                name="defaultLocation"
                                value={
                                    settings.defaultLocation
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter location"
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Default Experience
                            </label>

                            <select
                                name="defaultExperience"
                                value={
                                    settings.defaultExperience
                                }
                                onChange={
                                    handleChange
                                }
                            >

                                <option value="0-1 Years">
                                    0-1 Years
                                </option>

                                <option value="1-3 Years">
                                    1-3 Years
                                </option>

                                <option value="3-5 Years">
                                    3-5 Years
                                </option>

                                <option value="5-8 Years">
                                    5-8 Years
                                </option>

                                <option value="8+ Years">
                                    8+ Years
                                </option>

                            </select>

                        </div>

                    </div>

                </div>


                {/* NOTIFICATION SETTINGS */}

                <div className="settings-card">

                    <div className="settings-header">

                        <h3>
                            Notification Settings
                        </h3>

                        <p>
                            Manage recruitment email notifications.
                        </p>

                    </div>


                    {/* EMAIL */}

                    <div className="setting-row">

                        <div>

                            <strong>
                                Email Notifications
                            </strong>

                            <p>
                                Send email notifications for recruitment activities.
                            </p>

                        </div>


                        <button
                            type="button"
                            className={
                                settings.emailNotification
                                    ? "toggle active"
                                    : "toggle"
                            }
                            onClick={() =>
                                handleToggle(
                                    "emailNotification"
                                )
                            }
                        >

                            <span></span>

                        </button>

                    </div>


                    {/* INTERVIEW */}

                    <div className="setting-row">

                        <div>

                            <strong>
                                Interview Reminders
                            </strong>

                            <p>
                                Send reminders before scheduled interviews.
                            </p>

                        </div>


                        <button
                            type="button"
                            className={
                                settings.interviewReminder
                                    ? "toggle active"
                                    : "toggle"
                            }
                            onClick={() =>
                                handleToggle(
                                    "interviewReminder"
                                )
                            }
                        >

                            <span></span>

                        </button>

                    </div>


                    {/* CANDIDATE */}

                    <div className="setting-row">

                        <div>

                            <strong>
                                Candidate Notifications
                            </strong>

                            <p>
                                Notify candidates about application status changes.
                            </p>

                        </div>


                        <button
                            type="button"
                            className={
                                settings.candidateNotification
                                    ? "toggle active"
                                    : "toggle"
                            }
                            onClick={() =>
                                handleToggle(
                                    "candidateNotification"
                                )
                            }
                        >

                            <span></span>

                        </button>

                    </div>


                    {/* AUTO REJECT */}

                    <div className="setting-row">

                        <div>

                            <strong>
                                Automatic Rejection
                            </strong>

                            <p>
                                Automatically reject candidates who do not meet requirements.
                            </p>

                        </div>


                        <button
                            type="button"
                            className={
                                settings.autoReject
                                    ? "toggle active"
                                    : "toggle"
                            }
                            onClick={() =>
                                handleToggle(
                                    "autoReject"
                                )
                            }
                        >

                            <span></span>

                        </button>

                    </div>

                </div>


                {/* SAVE */}

                <div className="settings-footer">

                    <button
                        type="button"
                        className="primary-button"
                        onClick={handleSave}
                    >
                        Save Settings
                    </button>

                </div>

            </div>

        </div>
    );
}

export default RecruitmentSettings;
