import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";
import "react-toastify/dist/ReactToastify.css";

import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Navbar from "./layouts/Navbar";
import Footer from "./layouts/Footer";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Dashboard from "./pages/Dashboard/Dashboard";

import CompanyStaffUpdate from "./pages/CompanyStaff/Update/CompanyStaffUpdate";
import EmployerUpdate from "./pages/Employers/Update/EmployerUpdate";
import EmployerUpdateVerify from "./pages/Employers/Update/Verify/EmployerUpdateVerify";
import JobAdverts from "./pages/JobAdverts/JobAdverts";
import JobAdvertsAdd from "./pages/JobAdverts/Add/JobAdvertsAdd";
import JobAdvertsVerify from "./pages/JobAdverts/Verify/JobAdvertsVerify";
import JobSeekerCVUpdate from "./pages/JobSeekers/CV/Update/JobSeekerCVUpdate";

/* =====================================================
   EMPLOYEES
===================================================== */

import EmployeeAdd from "./pages/Employees/EmployeeAdd";
import EmployeeList from "./pages/Employees/EmployeeList";

/* =====================================================
   RECRUITMENT
===================================================== */

import Jobs from "./pages/Recruitment/Jobs";
import Candidates from "./pages/Recruitment/Candidates";
import RecruitmentSettings from "./pages/Recruitment/RecruitmentSettings";

/* =====================================================
   ROLES
===================================================== */

import RoleList from "./pages/Role/RoleList";
import RoleCreate from "./pages/Role/RoleCreate";

/* =====================================================
   LEAVE
===================================================== */

import LeaveDetailsList from "./pages/LeaveDetails/LeaveDetailsList";
import LeaveApply from "./pages/LeaveDetails/LeaveApply";
import LeaveRequestList from "./pages/LeaveDetails/LeaveRequestList";
import LeaveAction from "./pages/LeaveDetails/LeaveAction";

/* =====================================================
   ATTENDANCE
===================================================== */

import MyAttendance from "./pages/Attendance/MyAttendance";
import AdminAttendance from "./pages/Attendance/AdminAttendance";

import PrivateRoute from "./utils/PrivateRoute";
import JobAdd from "./pages/Recruitment/JobAdd";
import CompanyList from "./pages/Company/CompanyList";
import CompanyForm from "./pages/Company/CompanyForm";
import EmployeeReports from "./pages/reports/EmployeeReports";
import EmployeeInfo from "./pages/Employees/EmployeeInfo";
import AddPersonalDetails from "./pages/Employees/AddPersonalDetails";


function App() {

   return (

      <div id="App" className="d-flex flex-column">

         <Router>

            <main>

               <Switch>

                  <Route exact path="/" component={Login} />

                  <Route exact path="/login" component={Login} />

                  <Route exact path="/signup" component={Signup} />

                  {/* DASHBOARD */}

                  <PrivateRoute
                     exact
                     path="/dashboard"
                     component={Dashboard}
                  />

                  {/* EMPLOYEES */}

                  <PrivateRoute
                     exact
                     path="/employees"
                     component={EmployeeList}
                  />

                  <PrivateRoute
                     exact
                     path="/employees/add"
                     component={EmployeeAdd}
                  />

                  <PrivateRoute
                     exact
                     path="/employees/edit/:id"
                     component={EmployeeAdd}
                  />

                  {/* RECRUITMENT */}

                  <PrivateRoute
                     exact
                     path="/jobs"
                     component={Jobs}
                  />

                  <PrivateRoute
                     exact
                     path="/jobs/add"
                     component={JobAdd}
                  />

                  <PrivateRoute
                     exact
                     path="/jobs/edit/:id"
                     component={JobAdd}
                  />

                  <PrivateRoute
                     exact
                     path="/candidates"
                     component={Candidates}
                  />

                  <PrivateRoute
                     exact
                     path="/recruitmentSettings"
                     component={RecruitmentSettings}
                  />

                  {/* ROLES */}

                  <PrivateRoute
                     exact
                     path="/roles"
                     component={RoleList}
                  />

                  <PrivateRoute
                     exact
                     path="/role/create"
                     component={RoleCreate}
                  />

                  {/* LEAVE */}

                  <PrivateRoute
                     exact
                     path="/leaveDetailsList"
                     component={LeaveDetailsList}
                  />

                  <PrivateRoute
                     exact
                     path="/leave"
                     component={LeaveApply}
                  />

                  <PrivateRoute
                     exact
                     path="/leaveRequestList"
                     component={LeaveRequestList}
                  />

                  <PrivateRoute
                     exact
                     path="/leaveAction/:id"
                     component={LeaveAction}
                  />

                  {/* ATTENDANCE */}

                  <PrivateRoute
                     exact
                     path="/attendance"
                     component={MyAttendance}
                  />

                  <PrivateRoute
                     exact
                     path="/attendance/admin"
                     component={AdminAttendance}
                  />

                  {/* COMPANY */}

                  <PrivateRoute
                     exact
                     path="/company"
                     component={CompanyList}
                  />

                  <PrivateRoute
                     exact
                     path="/company/add"
                     component={CompanyForm}
                  />

                  <PrivateRoute
                     exact
                     path="/company/edit/:id"
                     component={CompanyForm}
                  />

                  {/* REPORTS */}

                  <PrivateRoute
                     exact
                     path="/employee-reports"
                     component={EmployeeReports}
                  />

                  {/* PROFILE */}

                  <PrivateRoute
                     exact
                     path="/profile"
                     component={EmployeeInfo}
                  />

                  {/* PERSONAL DETAILS */}

                  <PrivateRoute
                     exact
                     path="/add-personal-details"
                     component={AddPersonalDetails}
                  />

               </Switch>

            </main>


            {/* =================================================
               FOOTER
            ================================================= */}

            <Footer />


            {/* =================================================
               TOAST
            ================================================= */}

            <ToastContainer
               position="bottom-right"
               autoClose={5000}
               hideProgressBar={false}
               newestOnTop
               closeOnClick
               rtl={false}
               pauseOnFocusLoss
               draggable
               pauseOnHover
            />

         </Router>

      </div>
   );
}

export default App;
