import { Routes, Route } from 'react-router-dom';

import { Login } from './pages/Login';
import { DriverReg } from './pages/DriverReg';
import { StudentReg } from './pages/StudentReg';
import { Staff } from './pages/Staff';
import { Home } from './pages/Home';

function App() {
 
  return (
    <>
      
      <Routes>
        <Route path = '/' element = { <Login /> } />
        <Route path = '/driver' element = { <DriverReg /> } />
        <Route path = '/student' element = { <StudentReg /> } />
        <Route path = '/staff' element = { <Staff /> } />
        <Route path = '/home//*' element = { <Home  /> } />
      </Routes>
    </>
  )
}

export default App
