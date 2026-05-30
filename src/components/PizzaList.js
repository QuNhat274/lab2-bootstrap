import React from 'react';
import PizzaCard from './PizzaCard';

const pizzaData = [
  {
    id: 1,
    name: 'Margherita Pizza',
    price: '$40.00',
    salePrice: '$2.00',
    image: '/images/pizza1.jpg',
    description: 'Traditional Italian pizza with tomato sauce and mozzarella',
    hasSale: true
  },
  {
    id: 2,
    name: 'Mushroom Pizza',
    price: '$25.00',
    salePrice: null,
    image: '/images/pizza2.jpg',
    description: 'Fresh mushrooms and cheese',
    hasSale: false
  },
  {
    id: 3,
    name: 'Hawaiian Pizza',
    price: '$30.00',
    salePrice: null,
    image: '/images/pizza3.jpg',
    description: 'Ham, pineapple, and cheese',
    hasSale: false
  },
  {
    id: 4,
    name: 'Pesto Pizza',
    price: '$40.00',
    salePrice: '$3.00',
    image: '/images/pizza4.jpg',
    description: 'Pesto sauce, cherry tomatoes, and parmesan',
    hasSale: true
  }
];

const PizzaList = () => {
  return (
    <div className="container my-5">
      {/* Phần giới thiệu Neapolitan Pizza */}
      <div className="text-center mb-5 pb-3 border-bottom">
        <h2 className="fw-bold">Neapolitan Pizza</h2>
        <p className="text-muted fs-5 mt-3">
          If you are looking for traditional Italian pizza, the Neapolitan is the best option!
        </p>
      </div>
      
      {/* Tiêu đề Our Menu */}
      <h2 className="text-center mb-4">Our Menu</h2>
      
      {/* Danh sách pizza */}
      <div className="row">
        {pizzaData.map(pizza => (
          <PizzaCard 
            key={pizza.id}
            name={pizza.name}
            price={pizza.price}
            salePrice={pizza.salePrice}
            image={pizza.image}
            description={pizza.description}
            hasSale={pizza.hasSale}
          />
        ))}
      </div>
    </div>
  );
};

export default PizzaList;