import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Page1 from './Components/Reusable/Page1'
import Login from './Components/Reusable/Login/Login'
import Welcome from './Components/Reusable/Welcome'
import Attendance from './Components/Reusable/Groups/Attendance'
import Homework from './Components/Reusable/Groups/Homework'
import Result from './Components/Reusable/Groups/Result'
import ExamRoutine from './Components/Reusable/Groups/ExamRoutine'
import Solution from './Components/Reusable/Groups/Solution'
import Notice from './Components/Reusable/Groups/Notice'
import AddAccount from './Components/Reusable/Groups/AddAccount'
import Quiz from './Components/Reusable/Groups/Quiz'
import StudentPromotion from './Components/Reusable/Groups/StudentPromotion'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Page1/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/welcome' element={<Welcome/>} />
        <Route path='/attendance' element={<Attendance/>} />
        <Route path='/homework' element={<Homework/>} />
        <Route path='/result' element={<Result/>} />
        <Route path='/examroutine' element={<ExamRoutine/>} />
        <Route path='/solution' element={<Solution/>} />
        <Route path='/notice' element={<Notice/>} />
        <Route path='/addaccount' element={<AddAccount/>} />
        <Route path='/quiz' element={<Quiz/>} />
        <Route path='/studentpromotion' element={<StudentPromotion/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
