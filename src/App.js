import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppProvider from "./provider/AppProvider";
import DepartmentList from "./components/DepartmentList";
import EmployeeDetail from "./components/EmployeeDetail";
import EmployeeEdit from "./components/EmployeeEdit";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DepartmentList />} />
          <Route path="/employee/detail/:id" element={<EmployeeDetail />} />
          <Route path="/employee/edit/:id" element={<EmployeeEdit />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
export default App;