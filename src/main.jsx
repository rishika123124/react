import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './components/common/Header.jsx';
import Home from './components/pages/Home.jsx';
import Footer from './components/common/Footer.jsx';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='flex flex-col min-h-screen'>
      <Header/>
      <main className='flex-grow'>
        <Home/>
      </main>
      <Footer/>
    </div>
  </StrictMode>,
)
