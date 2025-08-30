import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Category = () => {
  const { categoryName } = useParams();
  const [categoryItems, setCategoryItems] = useState([]);
  const [editingItemId, setEditingItemId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategoryItems();
  }, [categoryName]);

  const fetchCategoryItems = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(`http://localhost:8000/category/${categoryName}/`);
      setCategoryItems(response.data.items);
    } catch (err) {
      console.error("Error fetching category:", err);
      setError("Failed to load category items. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // DELETE item
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      await axios.delete(`http://localhost:8000/items/${id}/`);
      setCategoryItems(categoryItems.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error deleting item:", err);
      setError("Failed to delete item. Please try again.");
    }
  };

  // Start editing
  const handleEdit = (item) => {
    setEditingItemId(item.id);
    setEditTitle(item.title);
    setEditContent(item.content);
    setError("");
  };

  // Save edited item
  const handleSave = async (id) => {
    if (!editTitle.trim() || !editContent.trim()) {
      setError("Title and content cannot be empty.");
      return;
    }

    try {
      await axios.put(`http://localhost:8000/saveitem/${id}/`, {
        title: editTitle,
        content: editContent,
      });
      setCategoryItems(
        categoryItems.map((item) =>
          item.id === id ? { ...item, title: editTitle, content: editContent } : item
        )
      );
      setEditingItemId(null);
      setEditTitle("");
      setEditContent("");
      setError("");
    } catch (err) {
      console.error("Error updating item:", err);
      setError("Failed to update item. Please try again.");
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingItemId(null);
    setEditTitle("");
    setEditContent("");
    setError("");
  };

  if (loading) {
    return (
      <div className="category-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading category items...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="category-container">
      <div className="category-header">
        <h1 className="category-title">{categoryName}</h1>
        <div className="category-meta">
          <span className="item-count">{categoryItems.length} items</span>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      {categoryItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No items found</h3>
          <p>This category doesn't have any items yet.</p>
        </div>
      ) : (
        <div className="items-grid">
          {categoryItems.map((item) => (
            <div key={item.id} className="item-card">
              {editingItemId === item.id ? (
                <div className="edit-form">
                  <div className="form-group">
                    <label htmlFor={`title-${item.id}`}>Title</label>
                    <input
                      id={`title-${item.id}`}
                      type="text"
                      className="form-input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Enter title..."
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`content-${item.id}`}>Content</label>
                    <textarea
                      id={`content-${item.id}`}
                      className="form-textarea"
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      placeholder="Enter content..."
                      rows={4}
                    />
                  </div>
                  <div className="form-actions">
                    <button
                      className="btn btn-primary"
                      onClick={() => handleSave(item.id)}
                    >
                      Save Changes
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="item-content">
                  <h3 className="item-title">{item.title}</h3>
                  <p className="item-description">{item.content}</p>
                  <div className="item-actions">
                    <button
                      className="btn btn-edit"
                      onClick={() => handleEdit(item)}
                      title="Edit item"
                    >
                      <span className="btn-icon">✏️</span>
                      Edit
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleDelete(item.id)}
                      title="Delete item"
                    >
                      <span className="btn-icon">🗑️</span>
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Category;