import React, { useContext } from 'react'
import { WishListContext } from '../contexts/WishListContext'
import ProductCard from './ProductCard';

function WishList() {
  const {wishlist} = useContext(WishListContext);
  return (
    <>
    <div className='wishlistContainer'>
    <h2>{wishlist.length === 0? "Add few wishes" : "it's Time to fullfill your wishes"}</h2>
    {wishlist.map((food) => (
        <ProductCard
          key={food.id}
          id={food.id}
          name={food.name}
          price={food.price}
          image_url={food.image_url}
          description={food.description}
          rating={food.rating}
          type={food.type}
        />
      ))}
      </div>
    
      
    </>
  )
}

export default WishList
