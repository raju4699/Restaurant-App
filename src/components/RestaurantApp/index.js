import {useState, useEffect, useContext} from 'react'
import {FiShoppingCart} from 'react-icons/fi'
import Loader from 'react-loader-spinner'

import CategoryList from '../CategoryList'
import DishesList from '../DishesList'
import RestaurantContext from '../../RestaurantContext'
import './index.css'

const RestaurantApp = () => {
  const [restaurantData, setRestaurantData] = useState({})
  const [isLoading, setLoading] = useState(false)

  const {restaurantName, tableMenuList = []} = restaurantData || {}

  const [selectedCategory, setSelectedCategory] = useState('')
  const {cart, setAllDishes} = useContext(RestaurantContext)

  useEffect(() => {
    if (tableMenuList.length > 0 && !selectedCategory) {
      setSelectedCategory(tableMenuList[0].menuCategory)
    }
  }, [tableMenuList])

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true)
      try {
        const res = await fetch(
          'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
        )
        const data = await res.json()

        const all = []

        const formattedData = {
          restaurantId: data[0].restaurant_id,
          restaurantName: data[0].restaurant_name,
          tableMenuList: data[0].table_menu_list.map(each => {
            each.category_dishes.forEach(d => {
              all.push({
                addonCat: d.addonCat,
                dishAvailability: d.dish_Availability,
                dishType: d.dish_Type,
                dishCalories: d.dish_calories,
                dishCurrency: d.dish_currency,
                dishDescription: d.dish_description,
                dishId: d.dish_id,
                dishImage: d.dish_image,
                dishName: d.dish_name,
                dishPrice: d.dish_price,
              })
            })

            return {
              categoryDishes: each.category_dishes.map(dish => ({
                addonCat: dish.addonCat.map(e => ({
                  addonCategory: e.addon_category,
                  addonCategoryId: e.addon_category_id,
                  addonSelection: e.addon_selection,
                  addons: e.addons.map(addon => ({
                    dishDescription: addon.dish_description,
                    dishId: addon.dish_id,
                    dishName: addon.dish_name,
                    dishPrice: addon.dish_price,
                  })),
                })),
                dishAvailability: dish.dish_Availability,
                dishType: dish.dish_Type,
                dishCalories: dish.dish_calories,
                dishCurrency: dish.dish_currency,
                dishDescription: dish.dish_description,
                dishId: dish.dish_id,
                dishImage: dish.dish_image,
                dishName: dish.dish_name,
                dishPrice: dish.dish_price,
              })),
              menuCategory: each.menu_category,
              menuCategoryId: each.menu_category_id,
            }
          }),
        }

        if (res.ok) {
          setRestaurantData(formattedData)
          setAllDishes(all)
        }
      } catch (error) {
        console.log('Error Occured:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [])

  const onCategoryChange = category => {
    setSelectedCategory(category)
  }

  const {categoryDishes = []} =
    tableMenuList.find(each => each.menuCategory === selectedCategory) ?? {}

  return (
    <div className="bg-container">
      {isLoading ? (
        <div className="loader-container">
          <Loader type="ThreeDots" color="#000" height={80} width={80} />
        </div>
      ) : (
        <div className="content-container">
          <header className="header-section">
            <h1 className="restaurant-name">{restaurantName}</h1>

            <div className="cart-icon-container">
              <p className="large-text">My Orders</p>
              <FiShoppingCart className="cart-icon" />
              <div className="cart-count-container">
                <p className="cart-count">
                  {cart.reduce((sum, each) => sum + each.addedToCart, 0)}
                </p>
              </div>
            </div>
          </header>

          <hr className="horizontal-line" />

          <CategoryList
            tableMenuList={tableMenuList}
            selectedCategory={selectedCategory}
            onCategoryChange={onCategoryChange}
          />

          {categoryDishes.length > 0 && (
            <DishesList categoryDishes={categoryDishes} />
          )}
        </div>
      )}
    </div>
  )
}

export default RestaurantApp
