// Write your code here
import {AiFillCheckCircle} from 'react-icons/ai'
import {RiErrorWarningFill} from 'react-icons/ri'
import {IoMdWarning} from 'react-icons/io'
import {MdWarning, MdInfo} from 'react-icons/md'

import Notification from '../Notification'
import './index.css'

const AlertNotifications = () => {
  const renderSuccessContainer = () => (
    <Notification>
      <div className="Notification-container">
        <div className="inside-container">
          <AiFillCheckCircle className="color one" />
          <h1 className="sub-heading first">Success</h1>
        </div>
        <div className="sub-container">
          <p className="description">
            You can Access all the files in the folder.
          </p>
        </div>
      </div>
    </Notification>
  )

  const renderErrorContainer = () => (
    <Notification>
      <div className="Notification-container">
        <div className="inside-container">
          <RiErrorWarningFill className="color two" />
          <h1 className="sub-heading two">Error</h1>
        </div>
        <div className="sub-container">
          <p className="description">
            Sorry, You are not Authorized to have access to delete the file.
          </p>
        </div>
      </div>
    </Notification>
  )

  const renderWarningContainer = () => (
    <Notification>
      <div className="Notification-container">
        <div className="inside-container">
          <MdWarning  className="color three" />
          <h1 className="sub-heading three">Warning</h1>
        </div>
        <div className="sub-container">
          <p className="description">
            Viewers of this file can see comments and suggestions.
          </p>
        </div>
      </div>
    </Notification>
  )

  const renderInfoContainer = () => (
    <Notification>
      <div className="Notification-container">
        <div className="inside-container">
          <MdInfo className="color four" />
          <h1 className="sub-heading four">info</h1>
        </div>
        <div className="sub-container">
          <p className="description">
            Anyone on the internet can view these files.
          </p>
        </div>
      </div>
    </Notification>
  )

  return (
    <div className="AlertNotifications-container">
      <h1 className="heading">Alert Notifications</h1>
      {renderSuccessContainer()}
      {renderErrorContainer()}
      {renderWarningContainer()}
      {renderInfoContainer()}
    </div>
  )
}

export default AlertNotifications
