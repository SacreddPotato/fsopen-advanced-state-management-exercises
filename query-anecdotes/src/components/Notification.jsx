import useNotifications from '../hooks/useNotify'

const Notification = () => {
  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 5,
  }

  const { notification } = useNotifications()

  return notification && <div data-testid="notification" style={style}>{notification}</div>
}

export default Notification
