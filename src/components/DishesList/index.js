import {useContext} from 'react'
import DishItem from '../DishItem'
import RestaurantContext from '../../RestaurantContext'
import './index.css'

const DishesList = ({categoryDishes}) => {
  const {dishCounts, setDishCounts} = useContext(RestaurantContext)
  const {allDishes, setCart} = useContext(RestaurantContext)

  const updateCart = updatedCounts => {
    const items = allDishes
      .map(dish => ({
        ...dish,
        addedToCart: updatedCounts[dish.dishId] || 0,
      }))
      .filter(item => item.addedToCart > 0)

    setCart(items)
  }

  const onIncrement = dishId => {
    setDishCounts(prev => {
      const updated = {...prev, [dishId]: (prev[dishId] || 0) + 1}
      updateCart(updated)
      return updated
    })
  }

  const onDecrement = dishId => {
    setDishCounts(prev => {
      const updated = {
        ...prev,
        [dishId]: Math.max(0, (prev[dishId] || 0) - 1),
      }
      updateCart(updated)
      return updated
    })
  }

  return (
    <ul className="dishes-list-container">
      {categoryDishes.map(each => (
        <DishItem
          key={each.dishId}
          dishDetails={{
            ...each,
            addedToCart: dishCounts[each.dishId] || 0,
          }}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
        />
      ))}
    </ul>
  )
}

export default DishesList
