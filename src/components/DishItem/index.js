import './index.css'

const DishItem = ({dishDetails, onIncrement, onDecrement}) => {
  const {
    addedToCart,
    addonCat,
    dishAvailability,
    dishCalories,
    dishCurrency,
    dishDescription,
    dishImage,
    dishName,
    dishPrice,
    dishType,
    dishId,
  } = dishDetails

  return (
    <li className='dish-list-item'>
      <div className='dish-item-first-container'>
        <div className={`dish-type-container ${dishType === 1 && 'non-veg'}`}>
          <span
            className={`dish-type-circle ${dishType === 1 && 'non-veg-circle'}`}
          />
        </div>

        <div className='dish-details-container'>
          <h3 className='dish-name'>{dishName}</h3>
          <h3 className='dish-currency'>
            {dishCurrency} {dishPrice}
          </h3>
          <p className='dish-description'>{dishDescription}</p>

          {dishAvailability ? (
            <div className='counter-container'>
              <button
                className='counter-button'
                onClick={() => onDecrement(dishId)}
                type='button'
              >
                -
              </button>
              <p className='counter-value'>{addedToCart}</p>
              <button
                className='counter-button'
                onClick={() => onIncrement(dishId)}
                type='button'
              >
                +
              </button>
            </div>
          ) : (
            <p className='not-available-text'>Not Available</p>
          )}

          {addonCat.length > 0 && (
            <button className='customization-button' type='button'>
              <p>Customizations available</p>
            </button>
          )}
        </div>
      </div>

      <div className='dish-item-second-container'>
        <p className='dish-calories'>{dishCalories} calories</p>
        <img className='dish-image' src={dishImage} alt={dishName} />
      </div>
    </li>
  )
}

export default DishItem
