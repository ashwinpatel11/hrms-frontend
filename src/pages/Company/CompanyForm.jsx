import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Sidebar from "../../layouts/Sidebar";
import { addCompany, getAllRoles, getCompany } from "../../api/employeeService";

import "./CompanyForm.css";

const EMPTY_COMPANY = {
  id: 0,

  // Tab 1
  companyName: "",
  companyCode: "",
  companyType: "",
  registrationNo: "",
  contactPerson: "",
  email: "",
  mobileNo: "",

  // Tab 2
  address: "",
  panNo: "",
  description: ""
};

const normalizeRoles = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.content)) return payload.content;
  if (Array.isArray(payload?.roles)) return payload.roles;
  return [];
};

const normalizeSelectedRoleList = (roleList, roles) => {
  if (!Array.isArray(roleList)) return [];

  return roleList
    .map((role) => {
      if (role && typeof role === "object") {
        const roleId = Number(role.id ?? role.roleId ?? role.value ?? 0);
        const roleName = role.name || role.roleName || role.userRole || `Role ${roleId}`;

        if (!Number.isNaN(roleId) && roleId > 0) {
          return { id: roleId, name: roleName };
        }
      }

      const matchedRole = roles.find(
        (item) => String(item.id) === String(role)
      );

      if (matchedRole) {
        return { id: Number(matchedRole.id), name: matchedRole.name };
      }

      const numericRoleId = Number(role);

      if (!Number.isNaN(numericRoleId) && numericRoleId > 0) {
        return { id: numericRoleId, name: `Role ${numericRoleId}` };
      }

      return null;
    })
    .filter(Boolean);
};

function CompanyForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [company, setCompany] = useState(EMPTY_COMPANY);

  const [activeTab, setActiveTab] = useState(1);

  const [loading, setLoading] = useState(false);

  // Role states
  const [roles, setRoles] = useState([]);
  const [selectedRoleId, setSelectedRoleId] = useState("");
  const [selectedRoles, setSelectedRoles] = useState([]);

  /* =====================================================
     LOAD COMPANY DATA
     ===================================================== */

  useEffect(() => {
    const loadRoles = async () => {
      try {
        const rolesResponse = await getAllRoles();
        const normalizedRoles = normalizeRoles(rolesResponse.data);
        setRoles(normalizedRoles);

        if (!isEdit) {
          setCompany(EMPTY_COMPANY);
          setSelectedRoles([]);
          return;
        }

        const companyResponse = await getCompany(id);
        const companyData = companyResponse.data || {};

        setCompany({
          ...EMPTY_COMPANY,
          ...companyData,
          id: Number(companyData.id || 0),
          companyName: companyData.companyName || "",
          companyCode: companyData.companyCode || "",
          companyType: companyData.companyType || "",
          registrationNo: companyData.registrationNo || "",
          contactPerson: companyData.contactPerson || "",
          email: companyData.email || "",
          mobileNo: companyData.mobileNo || "",
          address: companyData.address || "",
          panNo: companyData.panNo || "",
          description: companyData.description || "",
          roleList: companyData.roleList || ""
        });

        setSelectedRoles(
          normalizeSelectedRoleList(
            companyData.roleList || [],
            normalizedRoles
          )
        );
      } catch (error) {
        console.error("Error fetching roles/company:", error);
        alert("Unable to load company details");
      }
    };

    loadRoles();
  }, [id, isEdit]);

  /* =====================================================
     HANDLE CHANGE
     ===================================================== */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCompany((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  /* =====================================================
     ADD ROLE
     ===================================================== */

  const handleAddRole = () => {
    if (!selectedRoleId) {
      alert("Please select a role");
      return;
    }

    const roleToAdd = roles.find(
      (role) => String(role.id) === String(selectedRoleId)
    );

    if (!roleToAdd) {
      alert("Selected role not found");
      return;
    }

    const alreadyAdded = selectedRoles.some(
      (role) => String(role.id) === String(roleToAdd.id)
    );

    if (alreadyAdded) {
      alert("Role already added");
      return;
    }

    setSelectedRoles((prev) => [
      ...prev,
      { id: roleToAdd.id, name: roleToAdd.name }
    ]);

    setSelectedRoleId("");
  };

  /* =====================================================
     REMOVE ROLE
     ===================================================== */

  const handleRemoveRole = (roleId) => {
    setSelectedRoles((prev) =>
      prev.filter((role) => String(role.id) !== String(roleId))
    );
  };

  /* =====================================================
     VALIDATE TAB 1
     ===================================================== */

  const validateTab1 = () => {
    if (!company.companyName.trim()) {
      alert("Please enter company name");
      return false;
    }

    if (!company.companyCode.trim()) {
      alert("Please enter company code");
      return false;
    }

    if (!company.companyType) {
      alert("Please select company type");
      return false;
    }

    if (!company.registrationNo.trim()) {
      alert("Please enter registration number");
      return false;
    }

    if (!company.contactPerson.trim()) {
      alert("Please enter contact person");
      return false;
    }

    if (!company.email.trim()) {
      alert("Please enter email");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(company.email)) {
      alert("Please enter valid email address");
      return false;
    }

    if (!company.mobileNo.trim()) {
      alert("Please enter mobile number");
      return false;
    }

    if (!/^[0-9]{10}$/.test(company.mobileNo)) {
      alert("Please enter valid 10 digit mobile number");
      return false;
    }

    return true;
  };

  /* =====================================================
     VALIDATE TAB 2
     ===================================================== */

  const validateTab2 = () => {
    if (!company.address.trim()) {
      alert("Please enter company address");
      return false;
    }

    if (!company.panNo.trim()) {
      alert("Please enter PAN number");
      return false;
    }

    // PAN validation
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(company.panNo)) {
      alert("Please enter valid PAN number");
      return false;
    }

    if (selectedRoles.length === 0) {
      alert("Please add at least one role");
      return false;
    }

    if (!company.description.trim()) {
      alert("Please enter description");
      return false;
    }

    return true;
  };

  /* =====================================================
     NEXT TAB
     ===================================================== */

  const handleNext = () => {
    if (!validateTab1()) {
      return;
    }

    setActiveTab(2);
  };

  /* =====================================================
     BACK TAB
     ===================================================== */

  const handleBack = () => {
    setActiveTab(1);
  };

  /* =====================================================
     SAVE COMPANY
     ===================================================== */

  const saveCompany = (e) => {
    e.preventDefault();

    if (!validateTab1()) {
      setActiveTab(1);
      return;
    }

    if (!validateTab2()) {
      setActiveTab(2);
      return;
    }

    setLoading(true);

    const request = {
      id: Number(company.id),
      companyName: company.companyName.trim(),
      companyCode: company.companyCode.trim(),
      companyType: company.companyType,
      registrationNo: company.registrationNo.trim(),
      contactPerson: company.contactPerson.trim(),
      email: company.email.trim(),
      mobileNo: company.mobileNo.trim(),
      address: company.address.trim(),
      panNo: company.panNo.trim().toUpperCase(),
      roleList: selectedRoles.map((role) => Number(role.id)),
      description: company.description.trim()
    };

    console.log("Company Request:", request);

    addCompany(request)
      .then((response) => {
        console.log("Company Response:", response.data);

        alert("Company Added Successfully");

        // Reset company form
        setCompany(EMPTY_COMPANY);

        // Reset roles
        setSelectedRoleId("");
        setSelectedRoles([]);

        // Go back to first tab
        setActiveTab(1);
      })
      .catch((error) => {
        console.error("Save Company Error:", error);

        console.log("Status:", error.response?.status);

        console.log("Response:", error.response?.data);

        if (error.response) {
          const data = error.response.data;

          if (typeof data === "object" && data !== null) {
            alert(
              data.message ||
                data.error ||
                "Validation failed"
            );
          } else {
            alert(data || "Unable to save company");
          }
        } else {
          alert("Server Error");
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  /* =====================================================
     RENDER
     ===================================================== */

  return (
    <div className="container-fluid company-add-page">

      <div className="row company-add-row">

        {/* =====================================================
                         SIDEBAR
        ===================================================== */}

        <div className="col-md-2 p-0 company-add-sidebar">
          <Sidebar />
        </div>

        {/* =====================================================
                         MAIN
        ===================================================== */}

        <div className="col-md-10 p-0 company-add-main">

          <div className="company-add-content">

            {/* =====================================================
                         TOP HEADER
            ===================================================== */}

            <div className="company-add-top-header">

              <div className="company-add-search">

                <span className="company-add-search-icon">
                  ⌕
                </span>

                <input
                  type="text"
                  placeholder="Search anything..."
                />

                <span className="company-add-search-shortcut">
                  ⌘ F
                </span>

              </div>

              <div className="company-add-header-links">

                <span>Documents</span>

                <span>News</span>

                <span>Payslip</span>

                <span>Report</span>

              </div>

              <div className="company-add-header-right">

                <span className="company-add-header-icon">
                  ✉
                </span>

                <span className="company-add-header-icon">
                  ♧
                </span>

                <div className="company-add-user-profile">

                  <div className="company-add-user-avatar">
                    A
                  </div>

                  <span>⌄</span>

                </div>

              </div>

            </div>

            {/* =====================================================
                         PAGE
            ===================================================== */}

            <div className="company-add-page-container">

              {/* Page Header */}

              <div className="company-add-page-header">

                <div>

                  <h1>
                    Add New Company
                  </h1>

                  <p>
                    Create a new company profile
                  </p>

                </div>

              </div>

              {/* =====================================================
                         FORM CARD
              ===================================================== */}

              <div className="company-add-card">

                {/* Card Header */}

                <div className="company-add-card-header">

                  <div>

                    <h2>
                      Company Information
                    </h2>

                    <p>
                      Enter the company details below
                    </p>

                  </div>

                </div>

                {/* =====================================================
                         TABS
                ===================================================== */}

                <div className="company-tabs">

                  {/* TAB 1 */}

                  <button
                    type="button"
                    className={
                      activeTab === 1
                        ? "company-tab active"
                        : "company-tab"
                    }
                    onClick={() => setActiveTab(1)}
                  >

                    <span className="company-tab-number">
                      1
                    </span>

                    Company Information

                  </button>

                  {/* TAB 2 */}

                  <button
                    type="button"
                    className={
                      activeTab === 2
                        ? "company-tab active"
                        : "company-tab"
                    }
                    onClick={() => {

                      if (activeTab === 1) {
                        handleNext();
                      } else {
                        setActiveTab(2);
                      }

                    }}
                  >

                    <span className="company-tab-number">
                      2
                    </span>

                    Additional Information

                  </button>

                </div>

                {/* =====================================================
                         FORM BODY
                ===================================================== */}

                <div className="company-add-card-body">

                  <form
                    autoComplete="off"
                    onSubmit={saveCompany}
                  >

                    {/* Hidden ID */}

                    <input
                      type="hidden"
                      name="id"
                      value={company.id}
                      onChange={handleChange}
                    />

                    {/* =================================================
                         TAB 1
                    ================================================= */}

                    {activeTab === 1 && (

                      <div className="company-tab-content">

                        {/* Row 1 */}

                        <div className="company-form-row">

                          {/* Company Name */}

                          <div className="company-form-group">

                            <label>
                              Company Name
                              <span>*</span>
                            </label>

                            <input
                              type="text"
                              name="companyName"
                              value={company.companyName}
                              onChange={handleChange}
                              placeholder="Enter company name"
                              autoComplete="off"
                              required
                            />

                          </div>

                          {/* Company Code */}

                          <div className="company-form-group">

                            <label>
                              Company Code
                              <span>*</span>
                            </label>

                            <input
                              type="text"
                              name="companyCode"
                              value={company.companyCode}
                              onChange={handleChange}
                              placeholder="Enter company code"
                              autoComplete="off"
                              required
                            />

                          </div>

                        </div>

                        {/* Row 2 */}

                        <div className="company-form-row">

                          {/* Company Type */}

                          <div className="company-form-group">

                            <label>
                              Company Type
                              <span>*</span>
                            </label>

                            <select
                              name="companyType"
                              value={company.companyType}
                              onChange={handleChange}
                              required
                            >

                              <option value="">
                                Select Company Type
                              </option>

                              <option value="PRIVATE">
                                Private
                              </option>

                              <option value="PUBLIC">
                                Public
                              </option>

                              <option value="GOVERNMENT">
                                Government
                              </option>

                              <option value="PARTNERSHIP">
                                Partnership
                              </option>

                            </select>

                          </div>

                          {/* Registration No */}

                          <div className="company-form-group">

                            <label>
                              Registration No
                              <span>*</span>
                            </label>

                            <input
                              type="text"
                              name="registrationNo"
                              value={company.registrationNo}
                              onChange={handleChange}
                              placeholder="Enter registration number"
                              autoComplete="off"
                              required
                            />

                          </div>

                        </div>

                        {/* Row 3 */}

                        <div className="company-form-row">

                          {/* Contact Person */}

                          <div className="company-form-group">

                            <label>
                              Contact Person
                              <span>*</span>
                            </label>

                            <input
                              type="text"
                              name="contactPerson"
                              value={company.contactPerson}
                              onChange={handleChange}
                              placeholder="Enter contact person"
                              autoComplete="off"
                              required
                            />

                          </div>

                          {/* Email */}

                          <div className="company-form-group">

                            <label>
                              Email
                              <span>*</span>
                            </label>

                            <input
                              type="email"
                              name="email"
                              value={company.email}
                              onChange={handleChange}
                              placeholder="Enter email address"
                              autoComplete="off"
                              required
                            />

                          </div>

                        </div>

                        {/* Row 4 */}

                        <div className="company-form-row">

                          {/* Mobile */}

                          <div className="company-form-group">

                            <label>
                              Mobile No
                              <span>*</span>
                            </label>

                            <input
                              type="tel"
                              name="mobileNo"
                              value={company.mobileNo}
                              onChange={handleChange}
                              placeholder="Enter 10 digit mobile number"
                              maxLength="10"
                              pattern="[0-9]{10}"
                              autoComplete="off"
                              required
                            />

                          </div>

                          <div className="company-form-group company-empty-field">
                          </div>

                        </div>

                        {/* Buttons */}

                        <div className="company-form-actions">

                          <Link
                            to="/company"
                            className="company-back-btn"
                          >
                            Cancel
                          </Link>

                          <button
                            type="button"
                            className="company-next-btn"
                            onClick={handleNext}
                          >
                            Next
                            <span>→</span>
                          </button>

                        </div>

                      </div>

                    )}

                    {/* =================================================
                         TAB 2
                    ================================================= */}

                    {activeTab === 2 && (

                      <div className="company-tab-content">

                        {/* Address */}

                        <div className="company-form-group company-full-field">

                          <label>
                            Address
                            <span>*</span>
                          </label>

                          <textarea
                            name="address"
                            value={company.address}
                            onChange={handleChange}
                            placeholder="Enter company address"
                            rows="4"
                            required
                          />

                        </div>

                        {/* PAN */}

                        <div className="company-form-row">

                          <div className="company-form-group">

                            <label>
                              PAN No
                              <span>*</span>
                            </label>

                            <input
                              type="text"
                              name="panNo"
                              value={company.panNo}
                              onChange={(e) =>
                                setCompany((prev) => ({
                                  ...prev,
                                  panNo: e.target.value
                                    .toUpperCase()
                                    .replace(/[^A-Z0-9]/g, "")
                                }))
                              }
                              placeholder="Enter PAN number"
                              maxLength="10"
                              autoComplete="off"
                              required
                            />

                          </div>

                          <div className="company-form-group company-empty-field">
                          </div>

                        </div>

                        {/* =================================================
                             ROLE SECTION
                        ================================================= */}

                        <div className="company-form-row">

                          {/* Role Dropdown */}

                          <div className="company-form-group">

                            <label>
                              Role
                              <span>*</span>
                            </label>

                            <select
                              value={selectedRoleId}
                              onChange={(e) =>
                                setSelectedRoleId(e.target.value)
                              }
                            >

                              <option value="">
                                Select Role
                              </option>

                              {roles.map((roleItem) => (

                                <option
                                  key={roleItem.id}
                                  value={roleItem.id}
                                >
                                  {roleItem.name}
                                </option>

                              ))}

                            </select>

                          </div>

                          {/* Add Role Button */}

                          <div className="company-form-group">

                            <label>
                              &nbsp;
                            </label>

                            <button
                              type="button"
                              onClick={handleAddRole}
                              className="company-next-btn"
                            >
                              Add To Role
                            </button>

                          </div>

                        </div>

                        {/* =================================================
                             SELECTED ROLE LIST
                        ================================================= */}

                        <div className="company-form-group company-full-field">

                          <label>
                            List of Roles
                            <span>*</span>
                          </label>

                          <div className="company-role-tag-box">

                            {selectedRoles.length > 0 ? (

                              selectedRoles.map((role) => (

                                <span
                                  key={role.id}
                                  className="company-role-tag"
                                >
                                  <span>{role.name}</span>

                                  <button
                                    type="button"
                                    className="company-role-tag-remove"
                                    onClick={() => handleRemoveRole(role.id)}
                                    aria-label={`Remove ${role.name}`}
                                    title="Remove Role"
                                  >
                                    ×
                                  </button>

                                </span>

                              ))

                            ) : (

                              <span className="company-role-placeholder">
                                Selected role will appear here
                              </span>

                            )}

                          </div>

                        </div>

                        {/* =================================================
                             DESCRIPTION
                        ================================================= */}

                        <div className="company-form-group company-full-field">

                          <label>
                            Description
                            <span>*</span>
                          </label>

                          <textarea
                            name="description"
                            value={company.description}
                            onChange={handleChange}
                            placeholder="Enter company description"
                            rows="5"
                            required
                          />

                        </div>

                        {/* =================================================
                             BUTTONS
                        ================================================= */}

                        <div className="company-form-actions">

                          <button
                            type="button"
                            className="company-back-btn"
                            onClick={handleBack}
                          >
                            ← Back
                          </button>

                          <button
                            type="submit"
                            className="company-save-btn"
                            disabled={loading}
                          >

                            {loading
                              ? "Saving..."
                              : "Save Company"}

                          </button>

                        </div>

                      </div>

                    )}

                  </form>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CompanyForm;
