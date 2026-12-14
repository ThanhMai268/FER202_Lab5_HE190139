import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useAppContext } from '../provider/AppProvider';
import { instance } from '../lib/axios';
import Navbar from './Navbar';

function EmployeeEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { departments, employees, setEmployees } = useAppContext();

  const employee = employees.find((e) => String(e.id) === String(id));

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [empGender, setEmpGender] = useState('Male');
  const [empBirthdate, setEmpBirthdate] = useState('');
  const [empSalary, setEmpSalary] = useState('');
  const [depId, setDepId] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (employee) {
      setFirstName(employee.empName?.firstName || '');
      setLastName(employee.empName?.lastName || '');
      setEmpGender(employee.empGender || 'Male');
      setEmpBirthdate(employee.empBirthdate || '');
      setEmpSalary(employee.empSalary ?? '');
      setDepId(employee.depId ? String(employee.depId) : '');
    }
  }, [employee]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!firstName.trim() || !lastName.trim()) {
      setError('First name and last name are required.');
      return;
    }
    if (!empBirthdate) {
      setError('Birthdate is required.');
      return;
    }
    if (empSalary === '' || Number(empSalary) < 0) {
      setError('Salary must be a non-negative number.');
      return;
    }
    if (!depId) {
      setError('Please select a department.');
      return;
    }

    const updatedEmployee = {
      ...employee,
      empName: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      },
      empSalary: Number(empSalary),
      empGender,
      empBirthdate,
      depId: Number(depId),
    };

    try {
      setSaving(true);
      const res = await instance.put(`/employees/${employee.id}`, updatedEmployee);
      setEmployees((prev) =>
        prev.map((emp) => (String(emp.id) === String(employee.id) ? res.data : emp))
      );
      window.alert('Employee updated successfully!');
      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Failed to update employee. Please check the server connection.');
    } finally {
      setSaving(false);
    }
  };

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

  return (
    <Container>
      <Navbar />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Edit Employee</h2>
        <Button as={Link} to="/" variant="secondary">
          Back to Directory
        </Button>
      </div>

      <Card>
        <Card.Header className="bg-dark text-white">
          <h5 className="mb-0">Employee ID: {employee.id}</h5>
        </Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="firstName">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="lastName">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="empGender">
              <Form.Label>Gender</Form.Label>
              <Form.Select
                value={empGender}
                onChange={(e) => setEmpGender(e.target.value)}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3" controlId="empBirthdate">
              <Form.Label>Birthdate</Form.Label>
              <Form.Control
                type="date"
                value={empBirthdate}
                onChange={(e) => setEmpBirthdate(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="empSalary">
              <Form.Label>Salary</Form.Label>
              <Form.Control
                type="number"
                min="0"
                value={empSalary}
                onChange={(e) => setEmpSalary(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="depId">
              <Form.Label>Department</Form.Label>
              <Form.Select
                value={depId}
                onChange={(e) => setDepId(e.target.value)}
                required
              >
                <option value="">-- Select Department --</option>
                {departments.map((dep) => (
                  <option key={dep.id} value={dep.id}>
                    {dep.depName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button type="submit" variant="primary" disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button as={Link} to="/" variant="secondary">
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default EmployeeEdit;
