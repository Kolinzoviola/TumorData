import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3001';

function App() {
  const [tumors, setTumors] = useState([]);
  const [formData, setFormData] = useState({
    age: '',
    sex: '',
    site: '',
    size: '',
    type: '',
    grade: '',
    stage: '',
    surgery: '',
    chemotherapy: '',
    radiotherapy: '',
    recurrence: '',
    survival: '',
    treating_center: ''
  });
  const [editing, setEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  useEffect(() => {
    fetchTumors();
  }, []);

  const fetchTumors = async () => {
    const response = await axios.get(`${API_URL}/tumors`);
    setTumors(response.data.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await axios.put(`${API_URL}/tumors/${currentId}`, formData);
    } else {
      await axios.post(`${API_URL}/tumors`, formData);
    }
    fetchTumors();
    setFormData({
      age: '',
      sex: '',
      site: '',
      size: '',
      type: '',
      grade: '',
      stage: '',
      surgery: '',
      chemotherapy: '',
      radiotherapy: '',
      recurrence: '',
      survival: '',
      treating_center: ''
    });
    setEditing(false);
    setCurrentId(null);
  };

  const handleEdit = (tumor) => {
    setEditing(true);
    setCurrentId(tumor.id);
    setFormData(tumor);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/tumors/${id}`);
    fetchTumors();
  };

  return (
    <div className="container">
      <h1>Tumor Database</h1>
      <form onSubmit={handleSubmit}>
        <div className="row">
          {Object.keys(formData).map((key) => (
            <div className="col-md-4 mb-3" key={key}>
              <label className="form-label">{key.replace('_', ' ').toUpperCase()}</label>
              <input
                type="text"
                className="form-control"
                name={key}
                value={formData[key]}
                onChange={handleChange}
              />
            </div>
          ))}
        </div>
        <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add'} Tumor</button>
      </form>

      <hr />

      <h2>Tumor List</h2>
      <table className="table">
        <thead>
          <tr>
            {Object.keys(formData).map((key) => (
              <th key={key}>{key.replace('_', ' ').toUpperCase()}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tumors.map((tumor) => (
            <tr key={tumor.id}>
              {Object.keys(formData).map((key) => (
                <td key={key}>{tumor[key]}</td>
              ))}
              <td>
                <button className="btn btn-secondary" onClick={() => handleEdit(tumor)}>Edit</button>
                <button className="btn btn-danger" onClick={() => handleDelete(tumor.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;