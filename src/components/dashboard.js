import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CategoryDashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/dashboard/")
      .then((res) => res.json())
      .then((result) => {
        console.log("API response:", result);
        setData(result);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  const handleAddData = () => {
    navigate("/add_data");
  };

  // Organize data by categories
  const categorizeData = () => {
    const categories = {
      business: [],
      important: [],
      personal: []
    };

    if (Array.isArray(data)) {
      data.forEach((item) => {
        const category = item.category?.toLowerCase();
        if (categories[category]) {
          categories[category].push(item);
        }
      });
    }

    return categories;
  };

  const categorizedData = categorizeData();

  const handleCategoryClick = (category) => {
    setSelectedCategory(selectedCategory === category ? null : category);
  };

  const getCategoryIcon = (category) => {
  const icons = {
    business: "💼",
    important: "⭐",
    personal: "👤",
  };

  return (
    <span
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation(); // prevent triggering category expand
        navigate(`/category/${category}`);
      }}
    >
      {icons[category] || "📄"}
    </span>
  );
};


  const getCategoryTitle = (category) => {
    const titles = {
      business: "Business",
      important: "Important",
      personal: "Personal"
    };
    return titles[category];
  };

  return (
    <div className="category-dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <button className="add-data-btn" onClick={handleAddData}>
          + Add New Data
        </button>
      </div>

      <div className="categories-grid">
        {Object.entries(categorizedData).map(([category, items]) => (
          <div key={category} className="category-column">
            <div
              className={`category-header ${category}-category`}
              onClick={() => handleCategoryClick(category)}
            >
              <span className="category-icon">
                {getCategoryIcon(category)}
              </span>
              <h3 className="category-title">
                {getCategoryTitle(category)}
              </h3>
              <span className="items-count">({items.length})</span>
              <span
                className={`expand-arrow ${
                  selectedCategory === category ? "expanded" : ""
                }`}
              >
                ▼
              </span>
            </div>

            <div
              className={`category-content ${
                selectedCategory === category ? "visible" : ""
              }`}
            >
              {items.length > 0 ? (
                <div className="items-list">
                  {items.map((item, index) => (
                    <div key={index} className="data-item">
                      <div className="item-header">
                        <h4 className="item-title">{item.title}</h4>
                        <small style={{ color: "#888" }}>
                          {item.created_date}
                        </small>
                      </div>
                      <p className="item-content">{item.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-items">
                  <p>No items in this category</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedCategory && (
        <div
          className="category-overlay"
          onClick={() => setSelectedCategory(null)}
        ></div>
      )}
    </div>
  );
};

export default CategoryDashboard;
