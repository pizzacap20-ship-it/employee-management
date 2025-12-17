import { useState, useEffect } from "react";
import { Form, Container, Button } from "react-bootstrap";

export default function AddEmployee() {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [department, setDepartment] = useState("");
  const [yearsAtCompany, setYearsAtCompany] = useState("");
  const [employees, setEmployees] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  const API_URL = "https://employees-three.vercel.app/employees";

  const fetchEmployees = async () => {
    try {
      const response = await fetch(API_URL);
      // check if the Request was successful
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setEmployees(data);
    } catch (err) {
      setErrorMessage("Could not load employees");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // clear previous errors
    setErrorMessage("");
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, position, department, yearsAtCompany }),
      });
      // check if the the POST was successful
      if (!response.ok) {
        throw new Error(`Post failed with status: ${response.status}`);
      }
      // Refresh the list
      await fetchEmployees();
      // Clear form only on success
      setName("");
      setPosition("");
      setDepartment("");
      setYearsAtCompany("");
    } catch (err) {
      setErrorMessage("Failed to add employee. Please try again.");
      console.error(err);
    }
  };

  const handleName = (e) => {
    setName(e.target.value);
  };
  const handlePosition = (e) => {
    setPosition(e.target.value);
  };
  const handleDepartment = (e) => {
    setDepartment(e.target.value);
  };
  const handleYearsAtCompany = (e) => {
    setYearsAtCompany(e.target.value);
  };

  return (
    <Container className="mt-3">
      <Form onSubmit={handleSubmit}>
        <h1 className="my-3">🏢 Employee Management</h1>
        <h2 className="my-3">Add Employee</h2>
        {errorMessage && <p>{errorMessage}</p>}
        <Form.Control
          value={name}
          onChange={handleName}
          placeholder="Name"
          type="text"
        />
        <Form.Control
          value={position}
          onChange={handlePosition}
          placeholder="Position"
          type="text"
        />
        <Form.Control
          value={department}
          onChange={handleDepartment}
          placeholder="Department"
          type="text"
        />
        <Form.Control
          value={yearsAtCompany}
          onChange={handleYearsAtCompany}
          placeholder="Years at company"
          type="text"
        />
        <Button className="my-3" type="submit">
          Add Employee
        </Button>
      </Form>
      <p>Current Employees</p>
      <ul>
        {employees.map((employee) => (
          <li key={employee.id}>
            {employee.name} - {employee.position} ({employee.department}) -{" "}
            {employee.yearsAtCompany}
          </li>
        ))}
      </ul>
    </Container>
  );
}
