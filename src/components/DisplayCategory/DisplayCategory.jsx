import React from 'react';
import './DisplayCategory.css';
import Category from '../Category/Category.jsx';
import { assets } from '../../assets/assets.js';

const DisplayCategory = ({ categories, setSelectedCategory, selectedCategory }) => {
  if (!categories || categories.length === 0) {
    return <p>No Categories Available</p>;
  }

  return (
    <div className="row g-3" style={{ width: '100%', margin: 0 }}>
      <div key="All" className="col-md-3 col-sm-6" style={{ padding: "0 10px" }}>
      <Category
            categoryName="All Items"
            imgURL={assets.device}
            bgColor="#6c757d"
            numberOfItems={categories.reduce((acc,cat)=>acc+cat.items,0)}
            isSelected={selectedCategory === ""}
            onClick={() => setSelectedCategory("")}
          />
          </div>
      {categories.map(category => (
        <div key={category.categoryId} className="col-md-3 col-sm-6" style={{ padding: "0 10px" }}>
          <Category
            categoryName={category.name}
            imgURL={category.imgURL}
            bgColor={category.bgColor}
            numberOfItems={category.items}
            isSelected={selectedCategory === category.categoryId}
            onClick={() => setSelectedCategory(category.categoryId)}
          />
        </div>
      ))}
    </div>
  );
};

export default DisplayCategory;
