// Write your code here
import './index.css'

const TabItem = props => {
  const {items, pickUp, I} = props
  const {tabId, displayText} = items
  const on1 = () => {
    pickUp(tabId)
  }
  const r = I ? 'oo' : ''
  return (
    <li className="li">
      <button className={` button1 ${r}`} onClick={on1}>
        {displayText}
      </button>
    </li>
  )
}
export default TabItem
