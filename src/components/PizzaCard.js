import React from 'react';

const PizzaCard = ({ name, price, salePrice, image, description, hasSale }) => {
  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm">
        {/* Badge SALE nếu có */}
        {hasSale && (
          <div className="position-absolute top-0 start-0 bg-danger text-white px-3 py-1 m-2 rounded">
            SALE
          </div>
        )}
        
        <img 
          src={image} 
          className="card-img-top" 
          alt={name}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        
        <div className="card-body text-center">
          <h5 className="card-title fw-bold">{name}</h5>
          <div className="mb-2">
            {hasSale ? (
              <>
                <span className="text-muted text-decoration-line-through me-2">{price}</span>
                <span className="text-danger fw-bold fs-5">{salePrice}</span>
              </>
            ) : (
              <span className="text-danger fw-bold fs-5">{price}</span>
            )}
          </div>
          <button className="btn btn-outline-danger px-4">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;