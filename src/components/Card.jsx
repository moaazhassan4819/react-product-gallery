import React from 'react'

const Card = (props) => {
  const{product} = props
  return (

    <div className="card">
      <img src={product.thumbnail} alt={product.title} />

     <div className="text">
        <p className="title">{product.title}</p>
        <p className="rating">⭐ {product.rating}</p>
        <p className="price">${product.price}</p>
      </div>
    </div>
  )
}

export default Card