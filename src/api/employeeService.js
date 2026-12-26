import api from "./api";

export const getAllEmployees = () => {
    console.log(api +" users");
    return api.get("/user/getAllUsers");
};

export const addEmployee = (employee) => {
    return api.post("/user/addEmp", employee);
};

export const getSingleEmployee = (id) => {
    return api.get("/user/getSingleUser/" + id);
};

export const getAllDept = () => {
    return api.get("/user/getAllDept");
};

export const getAllEmp = (empType) => {
    return api.get("/user/getAllEmp", {
        params: {
            empType: empType
        }
    });
};

export const getAllRoles =()=>{
    return api.get('/role');
}

export const addRole = (role) => {
    console.log("serv :"+role.grade);
    return api.post("/role", null, {
        params: {
            description: role.description,
            grade: role.grade,
            userRole: role.userRole
        }
    });
};
export const getAllLeave = () => {
    return api.get("/leave");
};

export const applyLeave = (leaveDto) => {
    return api.post("/leave", leaveDto);
};

export const getAllReq = () => {
    return api.get("/leave/allReq");
};

export const getLeave = (id) => {
    return api.get("/leave/"+id);
};

export const leaveAction = (leaveId, leaveStatus) => {
    return api.get("/leave/action", {
        params: {
            leaveId: leaveId,
            leaveStatus: leaveStatus
        }
    });
};

export const getTodayAttendance = () => {
    return api.get("/attendance/today");
};


export const monthlyAttendance = () => {
    return api.get("/attendance/monthlyAttendance");
};
export const signInAttendance = (location) => {
    console.log("bck "+location);
    return api.post("/attendance/signIn", location);
};

export const signOutAttendance = () => {
    return api.post("/attendance/signOut");
};

export const getAllJobs = () => {
    return api.get("/jobs");
};

export const addJob = (rec) => {
    return api.post("/jobs", rec);
};

export const getJobById = (id) => {
    return api.get("/jobs/"+id);
};

export const deleteJob = (id) => {
    return api.delete("/jobs/"+id);
};

export const getAllCandidates = () => {
    return api.get("/candidates");
};
export const saveSettings = (rec) => {
    return api.post("/settings", rec);
};
export const addCompany = (company) => {
    return api.post("/company", company);
};

export const getSingleCompany = (id) => {
    return api.get(`/company/${id}`);
};

export const getAllCompanies = () => {
      console.log(api +" company");
    return api.get("/company");
};
export const getCompany = (id) => {
    return api.get("/company/" + id);
};
export const uploadLogo = (file) => {

    const formData = new FormData();

    formData.append("file", file);

    return api.post("/user/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });

};
export const getLogo = () => {
    return api.get("/user/getLogo", {
        responseType: "text"
    });

};

export const getPersonalDetail = (id) => {
    return api.get("/user/getPersonalDetail/" + id);
};

export const addPersonalDetail= (Details) => {
    return api.post("/user/addPersonalDetail", Details);
};