import React from 'react';
import './Category.css';

const Category = ({ categoryName, imgURL, bgColor, numberOfItems, isSelected, onClick }) => {
  return (
    <div
      className={`d-flex align-items-center p-3 rounded gap-1 position-relative category-hover`}
      style={{ backgroundColor: bgColor, cursor: 'pointer', position: 'relative' }}
      onClick={onClick}
    >
      <div style={{ position: 'relative', marginRight: '15px' }}>
        <img src={imgURL} alt={categoryName} className="category-image" />
        {isSelected && <div className="active-category"></div>}
      </div>
      <div>
        <h5 className="mb-0 text-white">{categoryName}</h5>
        <p className="mb-0 text-white"><b>{numberOfItems} Items</b></p>
      </div>
    </div>
  );
};

export default Category;
