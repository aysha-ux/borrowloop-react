
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './Pages/Home'
import Browse from './Pages/Browse'
import ItemDetails from './Pages/ItemDetails'
import UploadItem from './Pages/UploadItem'
import Register from './Pages/Register'
import Login from './Pages/Login'
import Requests from './Pages/Requests'
import Profile from './Pages/Profile'
import MyRequests from './Pages/MyRequests'
import MyUploadedItems from './Pages/MyUploadedItems'
import Pnf from './Pages/Pnf'
import Dashboard from './Pages/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/item/:id" element={<ItemDetails />} />
        <Route path="/upload" element={<UploadItem />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-requests" element={<MyRequests />} />
        <Route path="/my-items" element={<MyUploadedItems />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/*" element={<Pnf />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
