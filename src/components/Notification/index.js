// Write your code here

import {GrFormClose} from 'react-icons/gr'

import './index.css'

const Notification = props => {
  const {children} = props

  return (
    <div className="Notification">
      <div>{children}</div>
      <GrFormClose className="color" />
    </div>
  )
}

export default Notification
