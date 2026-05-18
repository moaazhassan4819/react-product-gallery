import { useEffect, useState } from 'react';
import axios from 'axios';
import React from 'react';

const Header = ({ selectedCategory, setSelectedCategory }) => {
    const [categoryList, setCategoryList] = useState([]);
    const getCategories = async() => {
    try {
        const categoryData = await axios.get("https://dummyjson.com/products/category-list")
          setCategoryList(categoryData.data)
        } catch (error) {
          console.log("Err", error);
        }
    }

    useEffect(() => {
        getCategories()
    }, [])

    return (
        <header className="main-header">
            <div className="header-content">
                <h1>PRODUCT HUB</h1>
                <p>Find your favorite gadgets and accessories</p>
            </div>

            <div className="filterBar">
                <h6>Search by Category</h6>

                <select value={selectedCategory} onChange={(event) => {
                    setSelectedCategory(event.target.value);
                    }}>
                    <option value="">All</option>

                    {categoryList.map((eachCategory) => {
                        return(
                        <option key={eachCategory} value={eachCategory}>
                            {eachCategory}
                        </option>
                        );
                    })}
                </select>
            </div>
        </header>
    )
}

export default Header