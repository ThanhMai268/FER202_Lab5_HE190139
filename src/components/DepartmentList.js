import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useAppContext } from '../provider/AppProvider'
import { Row, Col, Container, Form, Button, Table } from 'react-bootstrap';
import Navbar from './Navbar';

function DepartmentList() {
  const { departments, employees, projects, workons } = useAppContext();

  const [selectedDe, setSelectedDe] = useState([]);
  const [searchEmployee, setSearchEmployee] = useState("");

  const handleToggleDepartment = (depId) => {
    setSelectedDe((prev) =>
      prev.includes(depId)
        ? prev.filter((id) => id !== depId)
        : [...prev, depId]
    );
  };

  const filteredEmployeeDirect = employees.filter((employee) => {
    const matchDe = selectedDe.length > 0
      ? selectedDe.includes(String(employee.depId))
      : true;
    const fullName = `${employee.empName.firstName} ${employee.empName.lastName}`.toLowerCase();
    const matchEmployee = searchEmployee
      ? fullName.includes(searchEmployee.toLowerCase())
      : true;
    return matchDe && matchEmployee;
  })
    .sort((a, b) => Number(b.empSalary) - Number(a.empSalary));

  return (
    <Container>
      <Navbar />
      <Row>
        <Col md={2}>
          <h3 className='bg-dark text-white p-2'>Department Filter</h3>
          {departments.map((department) => (
            <div key={department.id} className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id={`department-${department.id}`}
                name="departmentFilter"
                value={department.id}
                checked={selectedDe.includes(String(department.id))}
                onChange={() => handleToggleDepartment(String(department.id))}
              />
              <label className="form-check-label" htmlFor={`department-${department.id}`}>
                {department.depName}
              </label>
            </div>
          ))}
        </Col>
        <Col md={10}>
          <h1>Employee Directory</h1>
          <Form.Control className='mb-3'
            type="text"
            placeholder="Search by Employee Name (e.g. 'An', 'Tran')..."
            value={searchEmployee}
            onChange={(e) => setSearchEmployee(e.target.value)}
          />
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Id</th>
                <th>FullName</th>
                <th>Salary</th>
                <th style={{ width: '110px' }}>Department</th>
                <th>Dependents</th>
                <th style={{ maxWidth: '150px' }}>Participating Projects (Total Hours)</th>
                <th style={{ minWidth: '190px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployeeDirect.map((employee) => {
                const department = departments.find(
                  (d) => String(d.id) === String(employee.depId)
                );

                const empWorkons = workons.filter(
                  (w) => String(w.empId) === String(employee.id)
                );
                const totalHours = empWorkons.reduce(
                  (sum, w) => sum + w.workHours,
                  0
                );
                const projectNames = empWorkons
                  .map((w) => {
                    const proj = projects.find(
                      (p) => String(p.id) === String(w.proId)
                    );
                    return proj ? `${proj.proName} (${w.workHours}h)` : null;
                  })
                  .filter(Boolean)
                  .join(", ");

                return (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.empName.firstName} {employee.empName.lastName}</td>
                    <td>{employee.empSalary}</td>
                    <td>{department?.depName}</td>
                    <td className="text-center">{employee.dependents?.length ?? 0}</td>
                    <td>
                      {empWorkons.length > 0
                        ? `${projectNames} - Total: ${totalHours}h`
                        : "None (0h)"}
                    </td>
                    <td className="text-nowrap">
                      <Button
                        as={Link}
                        to={`/employee/detail/${employee.id}`}
                        variant="outline-secondary"
                        size="sm"
                        className="me-1"
                      >
                        Detail
                      </Button>
                      <Button
                        as={Link}
                        to={`/employee/edit/${employee.id}`}
                        variant="warning"
                        size="sm"
                        className="me-1"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                      // onClick={() => addToCart(product)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  )
}

export default DepartmentList

// bonus/advanced
// employee/edit/:id