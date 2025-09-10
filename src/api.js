//create a  centrailized axios client and hleper fuctions for backend
import axios from "axios";

//declare the base url
const BASE_URL = "http://127.0.0.1:8000/";

//create an axios instance for accessing apis with standard values
export const api = axios.create({baseURL:BASE_URL,
    header: {"Content-Type":"application/json"},
    timeout: 15000,
});

//CRUD Helpers for employees
export const fetchEmployees = async()=>{

    const res = await api.get("/employees");
    return res.data;
};

export const fetchEmployeeById = async(id)=>{

    const res = await api.get(`/employees/${id}`);
    return res.data;
};

export const createEmployee = async(payload)=>{

    const res = await api.get("/employees",payload);
    return res.data;
};

export const updateEmployee = async(id,payload)=>{

    const res = await api.get(`/employees/${id}`,payload);
    return res.data;
};

