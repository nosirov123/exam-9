import React from 'react'

const Card = ({ img, name, price, aksiya,  }) => (
  <div className="card">
    <div className="card-img-wrap">
      <img src={img} alt={name} />
      {aksiya && (
        <span className="card-sale">{aksiya}</span>
      )}
    </div>
    <button className="card-btn">Add To Cart</button>
    <h3>{name}</h3>
    <p>${price}</p>
    {/* aksiya va retingni ham ko'rsatishingiz mumkin */}
  </div>
)

export default Card