import React, { useEffect, useState } from "react";
import { Link,useHistory } from "react-router-dom";
import Sidebar from "../../layouts/Sidebar";
import "./Recruitment.css";
import { deleteJob, getAllJobs } from "../../api/employeeService";

function Jobs() {
 const history = useHistory();
    const [search, setSearch] = useState("");

    const [jobs, setJobs] = useState([]);

    useEffect(() => {

        getAllJobs()
            .then((res) => {

                setJobs(res.data);

                console.log("job:", res.data);

            })
            .catch((error) => {

                console.error("Error fetching employees:", error);

            });

    }, []);

    const filteredJobs = jobs.filter((job) => {

        const searchText = search.toLowerCase();

        return (
            job.title.toLowerCase().includes(searchText) ||
            job.department.toLowerCase().includes(searchText) ||
            job.location.toLowerCase().includes(searchText)
        );

    });


    const handleDelete = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (confirmDelete) {
            deleteJob(id);
            history.push("/jobs");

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
                            Jobs
                        </h2>

                        <p>
                            Manage job openings and recruitment positions
                        </p>

                    </div>


                    <Link
                        to="/jobs/add"
                        className="primary-button"
                    >
                        + Add Job
                    </Link>

                </div>


                {/* STATISTICS */}

                <div className="job-stats">

                    <div className="stat-card">

                        <div className="stat-title">
                            Total Jobs
                        </div>

                        <div className="stat-value">
                            {jobs.length}
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-title">
                            Open Jobs
                        </div>

                        <div className="stat-value">
                            {
                                jobs.filter(
                                    (job) =>
                                        job.status === "Open"
                                ).length
                            }
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-title">
                            Closed Jobs
                        </div>

                        <div className="stat-value">
                            {
                                jobs.filter(
                                    (job) =>
                                        job.status === "Closed"
                                ).length
                            }
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-title">
                            Total Openings
                        </div>

                        <div className="stat-value">

                            {
                                jobs.reduce(
                                    (total, job) =>
                                        total + job.openings,
                                    0
                                )
                            }

                        </div>

                    </div>

                </div>


                {/* SEARCH */}

                <div className="table-card">

                    <div className="table-toolbar">

                        <div>

                            <h3>
                                Job List
                            </h3>

                        </div>


                        <input
                            type="text"
                            placeholder="Search jobs..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            className="search-input"
                        />

                    </div>


                    {/* TABLE */}

                    <div className="table-responsive">

                        <table className="recruitment-table">

                            <thead>

                                <tr>

                                    <th>
                                        Job Title
                                    </th>

                                    <th>
                                        Department
                                    </th>

                                    <th>
                                        Location
                                    </th>

                                    <th>
                                        Job Type
                                    </th>

                                    <th>
                                        Experience
                                    </th>

                                    <th>
                                        Openings
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Posted Date
                                    </th>

                                    <th>
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredJobs.length > 0 ? (

                                    filteredJobs.map((job) => (

                                        <tr key={job.id}>

                                            <td>
                                                <strong>
                                                    {job.title}
                                                </strong>
                                            </td>

                                            <td>
                                                {job.department}
                                            </td>

                                            <td>
                                                {job.location}
                                            </td>

                                            <td>
                                                {job.type}
                                            </td>

                                            <td>
                                                {job.experience}
                                            </td>

                                            <td>
                                                {job.openings}
                                            </td>

                                            <td>

                                                <span
                                                    className={
                                                        job.status === "Open"
                                                            ? "status-badge status-open"
                                                            : "status-badge status-closed"
                                                    }
                                                >
                                                    {job.status}
                                                </span>

                                            </td>

                                            <td>
                                                {job.postedDate}
                                            </td>

                                            <td>

                                                <div className="action-buttons">

                                                    <Link
                                                        to={`/jobs/view/${job.id}`}
                                                        className="action-view"
                                                    >
                                                        View
                                                    </Link>

                                                    <Link
                                                        to={`/jobs/edit/${job.id}`}
                                                        className="action-edit"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        className="action-delete"
                                                        onClick={() => handleDelete(job.id)}
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="9"
                                            className="no-data"
                                        >
                                            No jobs found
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

export default Jobs;
