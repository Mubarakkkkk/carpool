import { Routes, Route } from 'react-router-dom';

import { Login } from './pages/Login';
import { DriverReg } from './pages/DriverReg';
import { StudentReg } from './pages/StudentReg';
import { Staff } from './pages/Staff';
import { Home } from './pages/Home';
import { DriverHomePage } from './pages/DriverHomePage';

function App() {
 
  return (
    <>
      
      <Routes>
        <Route path = '/' element = { <Login /> } />
        <Route path = '/driver' element = { <DriverReg /> } />
        <Route path = '/student' element = { <StudentReg /> } />
        <Route path = '/staff' element = { <Staff /> } />
        <Route path = '/home//*' element = { <Home /> } />
        <Route path = '/driver-home//*' element = { <DriverHomePage /> } />
      </Routes>
    </>
  )
}

export default App
