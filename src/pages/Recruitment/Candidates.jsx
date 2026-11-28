import React, { useEffect, useState } from "react";
import Sidebar from "../../layouts/Sidebar";
import "./Recruitment.css";
import { getAllCandidates } from "../../api/employeeService";

function Candidates() {

    const [search, setSearch] = useState("");

    const [candidates, setCandidates] = useState([]);

     useEffect(() => {
    
            getAllCandidates()
                .then((res) => {
    
                    setCandidates(res.data);
    
                    console.log("candidates:", res.data);
    
                })
                .catch((error) => {
    
                    console.error("Error fetching employees:", error);
    
                });
    
        }, []);


    const filteredCandidates = candidates.filter(
        (candidate) => {

            const searchText =
                search.toLowerCase();

            return (
                candidate.name
                    .toLowerCase()
                    .includes(searchText) ||

                candidate.email
                    .toLowerCase()
                    .includes(searchText) ||

                candidate.position
                    .toLowerCase()
                    .includes(searchText)
            );

        }
    );


    const handleDelete = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this candidate?"
        );

        if (confirmDelete) {

            setCandidates(
                candidates.filter(
                    (candidate) =>
                        candidate.id !== id
                )
            );

        }

    };


    const getStatusClass = (status) => {

        switch (status) {

            case "Selected":
                return "status-selected";

            case "Shortlisted":
                return "status-shortlisted";

            case "Interview":
                return "status-interview";

            case "Rejected":
                return "status-rejected";

            default:
                return "status-applied";

        }

    };


    return (

        <div className="hrms-page">

            <Sidebar />


            <div className="hrms-content">

                {/* HEADER */}

                <div className="page-header">

                    <div>

                        <h2>
                            Candidates
                        </h2>

                        <p>
                            Manage candidates and recruitment applications
                        </p>

                    </div>

                    <button
                        type="button"
                        className="primary-button"
                    >
                        + Add Candidate
                    </button>

                </div>


                {/* STATISTICS */}

                <div className="job-stats">

                    <div className="stat-card">

                        <div className="stat-title">
                            Total Candidates
                        </div>

                        <div className="stat-value">
                            {candidates.length}
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-title">
                            Shortlisted
                        </div>

                        <div className="stat-value">

                            {
                                candidates.filter(
                                    (candidate) =>
                                        candidate.status ===
                                        "Shortlisted"
                                ).length
                            }

                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-title">
                            Interview
                        </div>

                        <div className="stat-value">

                            {
                                candidates.filter(
                                    (candidate) =>
                                        candidate.status ===
                                        "Interview"
                                ).length
                            }

                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-title">
                            Selected
                        </div>

                        <div className="stat-value">

                            {
                                candidates.filter(
                                    (candidate) =>
                                        candidate.status ===
                                        "Selected"
                                ).length
                            }

                        </div>

                    </div>

                </div>


                {/* TABLE */}

                <div className="table-card">

                    <div className="table-toolbar">

                        <h3>
                            Candidate List
                        </h3>


                        <input
                            type="text"
                            placeholder="Search candidates..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            className="search-input"
                        />

                    </div>


                    <div className="table-responsive">

                        <table className="recruitment-table">

                            <thead>

                                <tr>

                                    <th>
                                        Candidate
                                    </th>

                                    <th>
                                        Email
                                    </th>

                                    <th>
                                        Phone
                                    </th>

                                    <th>
                                        Position
                                    </th>

                                    <th>
                                        Experience
                                    </th>

                                    <th>
                                        Applied Date
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredCandidates.length > 0 ? (

                                    filteredCandidates.map(
                                        (candidate) => (

                                            <tr
                                                key={
                                                    candidate.id
                                                }
                                            >

                                                <td>

                                                    <strong>
                                                        {
                                                            candidate.name
                                                        }
                                                    </strong>

                                                </td>

                                                <td>
                                                    {
                                                        candidate.email
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        candidate.phone
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        candidate.position
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        candidate.experience
                                                    }
                                                </td>

                                                <td>
                                                    {
                                                        candidate.appliedDate
                                                    }
                                                </td>

                                                <td>

                                                    <span
                                                        className={
                                                            `status-badge ${getStatusClass(
                                                                candidate.status
                                                            )}`
                                                        }
                                                    >
                                                        {
                                                            candidate.status
                                                        }
                                                    </span>

                                                </td>

                                                <td>

                                                    <div className="action-buttons">

                                                        <button
                                                            type="button"
                                                            className="action-view"
                                                        >
                                                            View
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="action-edit"
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="action-delete"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    candidate.id
                                                                )
                                                            }
                                                        >
                                                            Delete
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        )
                                    )

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="8"
                                            className="no-data"
                                        >
                                            No candidates found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Candidates;
