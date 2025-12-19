
import './App.css'
import Navbar from './Components/Navbar'
import Create from './Components/Create'
import Read from './Components/Read'
import Update from './Components/Update'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ErrorBoundary from './Components/ErrorBoundary'

function App() {  

  return (
    <>
    
    <ErrorBoundary>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route exact path="/" element={<Create/>}/>
          <Route exact path="/read" element={<Read/>}/>
          <Route exact path="/edit/:id" element={<Update/>}/>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
    

    
    </>
  )
}


export default App

console.log("App.jsx loaded");
