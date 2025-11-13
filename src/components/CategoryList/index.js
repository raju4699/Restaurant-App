import {useRef, useState, useEffect} from 'react'
import {IoIosArrowBack, IoIosArrowForward} from 'react-icons/io'

import './index.css'

const CategoryList = ({tableMenuList, selectedCategory, onCategoryChange}) => {
  const listRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const checkScrollPosition = () => {
    if (listRef.current) {
      const {scrollLeft, scrollWidth, clientWidth} = listRef.current
      setShowLeftArrow(scrollLeft > 0)
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 1)
    }
  }

  useEffect(() => {
    checkScrollPosition()
    const listElement = listRef.current
    listElement.addEventListener('scroll', checkScrollPosition)
    window.addEventListener('resize', checkScrollPosition)

    return () => {
      listElement.removeEventListener('scroll', checkScrollPosition)
      window.removeEventListener('resize', checkScrollPosition)
    }
  }, [tableMenuList])

  const scroll = direction => {
    const listElement = listRef.current
    if (listElement) {
      const scrollAmount = direction === 'left' ? -200 : 200
      listElement.scrollBy({left: scrollAmount, behavior: 'smooth'})
    }
  }

  return (
    <div className="categories-wrapper">
      <button
        type="button"
        className={`scroll-button left ${showLeftArrow ? '' : 'hidden'}`}
        onClick={() => scroll('left')}
      >
        <IoIosArrowBack className="arrow-icon" />
      </button>

      <ul className="categories-list-container" ref={listRef}>
        {tableMenuList.map(each => (
          <li
            className={`categories-list-item ${
              selectedCategory === each.menuCategory && 'selected-category'
            }`}
            key={each.menuCategoryId}
          >
            <button
              onClick={() => onCategoryChange(each.menuCategory)}
              type="button"
              className={`categories-list-item-button ${
                selectedCategory === each.menuCategory &&
                'selected-category-button'
              }`}
            >
              {each.menuCategory}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`scroll-button right ${showRightArrow ? '' : 'hidden'}`}
        onClick={() => scroll('right')}
      >
        <IoIosArrowForward className="arrow-icon" />
      </button>
    </div>
  )
}

export default CategoryList
