// Write your code here
import './index.css'
const AppItem = props => {
  const {items2} = props
  const {imageUrl, appName} = items2
  return (
    <li className="li2">
      <img src={imageUrl} alt={appName} className="logo2" />
      <p className="p1">{appName}</p>
    </li>
  )
}
export default AppItem
