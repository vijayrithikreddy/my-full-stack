import ProductCard from './ProductCard'
import { foods } from '../data'
import './Body.css'

interface BodyProps {
  search: string;
}
//changes

function Body({search} : BodyProps) {
  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>
    <div className='productContainer'>
{filteredFoods.map((food) => (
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
      )).toSorted()}
      </div></>
  )
}

export default Body
