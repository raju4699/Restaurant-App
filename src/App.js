import {useState} from 'react'
import RestaurantApp from './components/RestaurantApp'
import RestaurantContext from './RestaurantContext'
import './App.css'

const App = () => {
  const [cart, setCart] = useState([])
  const [dishCounts, setDishCounts] = useState({})
  const [allDishes, setAllDishes] = useState([])

  return (
    <RestaurantContext.Provider
      value={{
        cart,
        setCart,
        dishCounts,
        setDishCounts,
        allDishes,
        setAllDishes,
      }}
    >
      <RestaurantApp />
    </RestaurantContext.Provider>
  )
}

export default App
