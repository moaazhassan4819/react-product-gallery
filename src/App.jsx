import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import Card from './components/Card';
import Header from './components/Header';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const getApiData = useCallback(async() => {

    try {
      const apiResponce = await axios.get(`https://dummyjson.com/products${selectedCategory ? `/category/${selectedCategory}` : ""
      }`
    );
      console.log(apiResponce.data);
      setProducts(apiResponce.data.products)
    } catch (error) {
      console.log("Err", error);
    }
  }, [selectedCategory])

  useEffect(() => {
    getApiData()
  }, [selectedCategory, getApiData])

  return (
    <div className="products-container">
       <Header
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {products.map((eachProduct) => {
        return(
          <Card key={eachProduct.id} product={eachProduct} />
        )
      })}
    </div>
  );
}

export default App;
