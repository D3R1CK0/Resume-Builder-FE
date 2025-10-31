
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import ResumeGenerator from './pages/ResumeGenerator'
import History from './pages/History'
import Pnf from './pages/Pnf'
import Form from './pages/Form'

function App() {
 

  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
       <Route path='/resumegenerator' element={<ResumeGenerator/>}/>
       <Route path='/history' element={<History/>}/>
       <Route path='/form' element={<Form/>}/>
       <Route path='*' element={<Pnf/>}/>
    </Routes>

    
    
     
    </>
  )
}

export default App
