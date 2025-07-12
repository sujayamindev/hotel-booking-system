import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import theme from './theme/theme'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import RoomsPage from './pages/RoomsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import BookingPage from './pages/BookingPage'
import BookingSuccessPage from './pages/BookingSuccessPage'
import NotFoundPage from './pages/NotFoundPage'
import './App.css'
import AdminDashboard from './pages/AdminDashboard'
import ProfilePage from './pages/ProfilePage'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <CssBaseline />
        <Routes>
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/rooms" element={<MainLayout><RoomsPage /></MainLayout>} />
          <Route path="/login" element={<MainLayout><LoginPage /></MainLayout>} />
          <Route path="/signup" element={<MainLayout><SignupPage /></MainLayout>} />
          <Route path="/booking" element={<MainLayout><BookingPage /></MainLayout>} />
          <Route path="/booking-success" element={<MainLayout><BookingSuccessPage /></MainLayout>} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/profile" element={<MainLayout><ProfilePage /></MainLayout>} />
          <Route path="*" element={<MainLayout><NotFoundPage /></MainLayout>} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
