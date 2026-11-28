import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './pages/register'
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import FindRides from './pages/findrides'
import OfferRide from './pages/offerRide'
import MyRides from './pages/myrides'
import './App.css'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/findrides" element={<FindRides />} />
                <Route path="/offerride" element={<OfferRide />} />
                <Route path="/myrides" element={<MyRides />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App