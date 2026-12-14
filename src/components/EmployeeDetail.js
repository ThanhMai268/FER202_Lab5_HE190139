import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Card, Row, Col, Table, Button } from 'react-bootstrap';
import { useAppContext } from '../provider/AppProvider';
import Navbar from './Navbar';

function EmployeeDetail() {
  const { id } = useParams();
  const { departments, employees, projects, workons } = useAppContext();

  const employee = employees.find((e) => String(e.id) === String(id));

  if (!employee) {
    return (
      <Container>
        <Navbar />
        <Card className="p-4 text-center">
          <h4>Employee not found</h4>
          <div className="mt-3">
            <Button as={Link} to="/" variant="secondary">
              Back to Directory
            </Button>
          </div>
        </Card>
      </Container>
    );
  }

  const department = departments.find(
    (d) => String(d.id) === String(employee.depId)
  );

  const empWorkons = workons.filter(
    (w) => String(w.empId) === String(employee.id)
  );
  const totalHours = empWorkons.reduce((sum, w) => sum + w.workHours, 0);

  return (
    <Container>
      <Navbar />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Employee Detail: {employee.empName.firstName} {employee.empName.lastName}</h2>
        <Button as={Link} to="/" variant="secondary">
          Back to Directory
        </Button>
      </div>

      <Card>
        <Card.Body>
          <Row className="mb-2">
            <Col md={6}>
              <strong>Employee ID:</strong> {employee.id}
            </Col>
            <Col md={6}>
              <strong>Gender:</strong> {employee.empGender}
            </Col>
          </Row>

          <Row className="mb-2">
            <Col md={6}>
              <strong>Birthdate:</strong> {employee.empBirthdate}
            </Col>
            <Col md={6}>
              <strong>Salary:</strong> {Number(employee.empSalary).toLocaleString()}
            </Col>
          </Row>

          <Row className="mb-4">
            <Col md={6}>
              <strong>Department:</strong> {department?.depName || 'N/A'}
            </Col>
            <Col md={6}>
              <strong>Supervisor ID:</strong>{' '}
              {employee.supervisorId ?? 'None'}
            </Col>
          </Row>

          <h5>Dependents ({employee.dependents?.length ?? 0})</h5>
          {employee.dependents && employee.dependents.length > 0 ? (
            <Table striped bordered hover responsive className="mb-4">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Birthdate</th>
                  <th>Relationship</th>
                </tr>
              </thead>
              <tbody>
                {employee.dependents.map((dep, index) => (
                  <tr key={index}>
                    <td>{dep.fullName}</td>
                    <td>{dep.birthDate}</td>
                    <td>{dep.relationship}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-muted mb-4">No dependents</p>
          )}

          <h5>Participating Projects (Total: {totalHours}h)</h5>
          {empWorkons.length > 0 ? (
            <Table striped bordered hover responsive className="mb-0">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Location</th>
                  <th>Work Hours</th>
                </tr>
              </thead>
              <tbody>
                {empWorkons.map((w) => {
                  const proj = projects.find(
                    (p) => String(p.id) === String(w.proId)
                  );
                  return (
                    <tr key={w.id}>
                      <td>{proj?.proName || 'Unknown'}</td>
                      <td>{proj?.location?.join(', ') || 'N/A'}</td>
                      <td>{w.workHours}h</td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          ) : (
            <p className="text-muted mb-0">Not participating in any projects</p>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default EmployeeDetail;
