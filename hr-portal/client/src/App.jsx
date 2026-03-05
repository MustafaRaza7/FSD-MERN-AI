import { Routes, Route } from 'react-router-dom'
import Login from './components/Login'
import SignUp from './components/SignUp'
import HrDashboard from './components/HrDashboard'
import ViewEmployee from './components/ViewEmployee'
import ViewLeave from './components/ViewLeave'
import EmployeesDashboard from './components/EmployeesDashboard'
import ViewProfile from './components/ViewProfile'
import ApplyLeave from './components/ApplyLeave'
import LeaveStatus from './components/LeaveStatus'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/signup' element={<SignUp />} />
      <Route path='/hr-dashboard' element={<HrDashboard />}>
        <Route path='viewEmployee' element={<ViewEmployee />} />
        <Route path='viewLeave' element={<ViewLeave />} />
      </Route>
      <Route path='/employee-dashboard' element={<EmployeesDashboard />}>
        <Route path='viewProfile' element={<ViewProfile />} />
        <Route path='applyLeave' element={<ApplyLeave />} />
        <Route path='viewLeaveStatus' element={<LeaveStatus />} />
      </Route>
    </Routes>
  )
}

export default App