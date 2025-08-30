import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddData = () => {
  const navigate = useNavigate();
  const [add, setAdd] = useState({ category: "", title: "", content: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdd((prev) => ({ ...prev, [name]: value }));
    // Clear message when user starts typing
    if (message) setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!add.title.trim() || !add.content.trim() || !add.category) {
      setMessage("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:8000/add_data",
        add,
        { headers: { "Content-Type": "application/json" } }
      );
      setMessage(res.data.message || "Data added successfully!");
      setAdd({ category: "", title: "", content: "" }); // reset form
    } catch (error) {
      console.error(error.response ? error.response.data : error);
      setMessage(error.response?.data?.message || "Error inserting data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-data-container">
      <div className="add-data-card">
        <h2 className="add-data-title">Add New Data</h2>
        
        <form onSubmit={handleSubmit} className="add-data-form">
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Title <span className="required">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={add.title}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter the title"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="content" className="form-label">
              Content <span className="required">*</span>
            </label>
            <textarea
              id="content"
              name="content"
              value={add.content}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Enter the content"
              rows="4"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category" className="form-label">
              Category <span className="required">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={add.category}
              onChange={handleChange}
              className="form-select"
              disabled={loading}
            >
              <option value="">-- Select Category --</option>
              <option value="Business">Business</option>
              <option value="Personal">Personal</option>
              <option value="Important">Important</option>
            </select>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className={`btn-primary ${loading ? 'btn-loading' : ''}`}
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Data'}
            </button>
            
            <button 
              type="button" 
              className="btn-secondary"
              onClick={() => navigate(-1)}
              disabled={loading}
            >
              Cancel
            </button>
          </div>

          {message && (
            <div className={`message ${message.includes('Error') || message.includes('fill') ? 'message-error' : 'message-success'}`}>
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default AddData;