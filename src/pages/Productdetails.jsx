import React from 'react'

import '../styles/ProductDetails.css'

function ProductDetails() {

  return (

    <div className='products'>

      <div className='product-card'>

        <img
          src='https://images.unsplash.com/photo-1542291026-7eec264c27ff'
          alt='shoe'
        />

        <h2>Nike Shoes</h2>

        <p>
          Premium stylish shoes for modern fashion.
        </p>

        <button>Buy Now</button>

      </div>

      <div className='product-card'>

        <img
          src='https://images.unsplash.com/photo-1511707171634-5f897ff02aa9'
          alt='mobile'
        />

        <h2>Smart Phone</h2>

        <p>
          Latest smartphone with amazing features.
        </p>

        <button>Buy Now</button>

      </div>

    </div>

  )

}

export default ProductDetails