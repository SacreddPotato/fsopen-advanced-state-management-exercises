import { useContext } from 'react';
import NotificationContext from '../context/NotifcationContext.jsx';

const useNotify = () => useContext(NotificationContext);

export default useNotify;