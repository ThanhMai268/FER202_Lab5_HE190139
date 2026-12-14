import { createContext, useContext, useState, useEffect } from "react";
import { instance } from "../lib/axios";

const AppContext = createContext();

const AppProvider = ({ children }) => {
    const [departments, setDepartments] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [projects, setProjects] = useState([]);
    const [workons, setWorkons] = useState([]);
    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const [departmentsRes, employeesRes, projectsRes, workonsRes] =
                    await Promise.all([
                        instance.get("/departments"),
                        instance.get("/employees"),
                        instance.get("/projects"),
                        instance.get("/workons")
                    ])
                setDepartments(departmentsRes.data);
                setEmployees(employeesRes.data);
                setProjects(projectsRes.data);
                setWorkons(workonsRes.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchAllData();
    }, []);

    return <AppContext.Provider value={{ departments, setDepartments, employees, setEmployees, projects, setProjects, workons, setWorkons }}>{children}</AppContext.Provider>
}
export const useAppContext = () => {
    return useContext(AppContext);
}
export default AppProvider;