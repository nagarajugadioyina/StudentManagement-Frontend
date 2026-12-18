import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://studentmanagement-backend-rgi4.onrender.com/students";

function App() {

  const [students, setStudents] = useState([]);

  const [student, setStudent] = useState({
    id: "",
    name: "",
    course: "",
    fee: ""
  });

  const [searchId, setSearchId] = useState("");

  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  // Get all students
  const getAllStudents = async () => {
    try {
      const response = await axios.get(`${API_URL}`);
      setStudents(response.data);
    } catch (error) {
      setMessage("Unable to fetch students");
      console.error(error);
    }
  };

  // Add student
  const addStudent = async (e) => {
    e.preventDefault();

    try {
      const newStudent = {
        id: Number(student.id),
        name: student.name,
        course: student.course,
        fee: Number(student.fee)
      };

      await axios.post(API_URL, newStudent);

      setMessage("Student added successfully!");

      clearForm();
      getAllStudents();

    } catch (error) {
      setMessage("Failed to add student");
      console.error(error);
    }
  };

  // Search student by ID
  const searchStudent = async () => {

    if (!searchId) {
      setMessage("Please enter student ID");
      return;
    }

    try {
      const response = await axios.get(
        `${API_URL}/${searchId}`
      );

      setStudent(response.data);

      setMessage("Student found successfully!");

    } catch (error) {
      setMessage("Student not found");
      console.error(error);
    }
  };

  // Update student
  const updateStudent = async () => {

    if (!student.id) {
      setMessage("Please enter student ID");
      return;
    }

    try {

      const updatedStudent = {
        name: student.name,
        course: student.course,
        fee: Number(student.fee)
      };

      await axios.put(
        `${API_URL}/${student.id}`,
        updatedStudent
      );

      setMessage("Student updated successfully!");

      clearForm();
      getAllStudents();

    } catch (error) {
      setMessage("Failed to update student");
      console.error(error);
    }
  };

  // Delete student
  const deleteStudent = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(`${API_URL}/${id}`);

      setMessage("Student deleted successfully!");

      getAllStudents();

    } catch (error) {
      setMessage("Failed to delete student");
      console.error(error);
    }
  };

  // Clear form
  const clearForm = () => {

    setStudent({
      id: "",
      name: "",
      course: "",
      fee: ""
    });

    setSearchId("");
  };

  // Load students when component starts
  useEffect(() => {
    getAllStudents();
  }, []);

  return (

    <div className="container">

      <h1>Student Management System</h1>

      <h2>Student Details</h2>

      <form onSubmit={addStudent}>

        <input
          type="number"
          name="id"
          placeholder="Student ID"
          value={student.id}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="fee"
          placeholder="Fee"
          value={student.fee}
          onChange={handleChange}
          required
        />

        <div className="buttons">

          <button type="submit">
            Add Student
          </button>

          <button
            type="button"
            onClick={updateStudent}
          >
            Update Student
          </button>

          <button
            type="button"
            onClick={clearForm}
          >
            Clear
          </button>

        </div>

      </form>

      <hr />

      <h2>Search Student</h2>

      <div className="search">

        <input
          type="number"
          placeholder="Enter Student ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />

        <button onClick={searchStudent}>
          Search
        </button>

      </div>

      <p className="message">{message}</p>

      <hr />

      <h2>All Students</h2>

      <button
        className="refresh"
        onClick={getAllStudents}
      >
        Refresh Students
      </button>

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Fee</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {students.length > 0 ? (

            students.map((s) => (

              <tr key={s.id}>

                <td>{s.id}</td>

                <td>{s.name}</td>

                <td>{s.course}</td>

                <td>{s.fee}</td>

                <td>

                  <button
                    className="edit"
                    onClick={() => setStudent(s)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteStudent(s.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="5">
                No Students Available
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>

  );
}

export default App;