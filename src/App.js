import React from 'react';
import './App.css';
import Header from './components/Header';
import PizzaList from './components/PizzaList';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <PizzaList />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;