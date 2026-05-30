import './index.css'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import {provider} from 'react-redux'
import {store} from './redux/store'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <App />
    </Provider>
)
