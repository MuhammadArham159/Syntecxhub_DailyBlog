import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { store } from './store/store.js'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#0D0D0D',
              color: '#FAFAF8',
              fontFamily: 'DM Sans, system-ui, sans-serif',
              fontSize: '14px',
              fontWeight: '500',
              borderRadius: '16px',
              padding: '14px 20px',
              boxShadow: '0 20px 60px rgba(13,13,13,0.2)',
              border: '1px solid rgba(255,255,255,0.08)',
            },
            success: {
              iconTheme: { primary: '#C9933A', secondary: '#0D0D0D' },
            },
            error: {
              iconTheme: { primary: '#E85D4A', secondary: '#FAFAF8' },
            },
          }}
        />
      </HelmetProvider>
    </Provider>
  </React.StrictMode>,
)