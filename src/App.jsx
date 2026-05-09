import { useEffect, useState } from 'react';
import axios from 'axios';
import Card from './components/Card';
import Header from './components/Header';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);

  const getApiData = async() => {

    try {
      const apiResponce = await axios.get("https://dummyjson.com/products")
      console.log(apiResponce);
      setProducts(apiResponce.data.products)
    } catch (error) {
      console.log("Err", error);
    }
  }

  useEffect(() => {
    getApiData()
  }, [])


  return (
    <div className="products-container">
      <Header />  
      {products.map((eachProduct) => {
        return(
          <Card key={eachProduct.id} product={eachProduct} />
        )
      })}
    </div>
  );
}

export default App;
