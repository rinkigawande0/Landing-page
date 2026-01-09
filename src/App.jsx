import './App.css'
import Navigation from './components/Landing/Home/Navigation'
import { Outlet } from 'react-router-dom';
import FooterSection from './components/Landing/Home/FooterSection';
function App() {


  return (
    <>
      <Navigation />
      <main>
        <Outlet />
      </main>
      <FooterSection />
       

    </>
  )
}

export default App
