//import {BrowserRouter,Route,Switch} from "react-router-dom"
import {BrowserRouter, Route, Routes} from 'react-router-dom'

//import Header from './components/Header'
import BlogsList from './components/BlogsList'
import About from './components/About'
import Contact from './components/Contact'
import NotFound from './components/NotFound'
//import Header from "./components/Header"
import BlogItemDetailsWrapper from './components/BlogItemDetails'
import Login from "./components/Login"
import ProtectedRoute from './components/PretectedRoute'
 
const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><BlogsList/></ProtectedRoute>} />
      <Route path="/about" element={<ProtectedRoute><About/></ProtectedRoute>} />
      <Route path="/contact" element={<ProtectedRoute><Contact/></ProtectedRoute>} />
      <Route path="/user/:id" element={<ProtectedRoute><BlogItemDetailsWrapper/></ProtectedRoute>} />
      <Route path="*" element={<ProtectedRoute><NotFound/></ProtectedRoute>}/>
    </Routes>
  </BrowserRouter>
)

export default App

