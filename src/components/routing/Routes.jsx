import React from 'react'
import Landing from '../pages/Landing';
import SignIn from '../pages/SignIn';
import SignUp from '../pages/SignUp';
import Dashboard from '../dashboard/Dashboard';
import Layout from '../layout/Layout';
import Profile from '../pages/Profile';
import Contests from '../pages/Contests';
import Quiz from '../pages/Quiz';
import Leaderboard from '../pages/Leaderboard';
import Community from '../pages/Community';
import Practice from '../pages/Practice'


import { Routes, Route } from 'react-router-dom'
const Routing = () => {
  return (
   
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Landing/>} />
        
        {/* Auth Pages (without layout) */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        
        {/* Protected Pages (with layout) */}
        <Route path="/dashboard" element={
          <Layout>
            <Dashboard />
          </Layout>
        } />
        <Route path="/profile" element={
          <Layout>
            <Profile />
          </Layout>
        } />
        <Route path="/contests" element={
          <Layout>
            <Contests />
          </Layout>
        } />
        <Route path="/quiz" element={
          <Layout>
            <Quiz />
          </Layout>
        } />
        <Route path="/leaderboard" element={
          <Layout>
            <Leaderboard />
          </Layout>
        } />
        <Route path="/community" element={
          <Layout>
            <Community />
          </Layout>
        } />
        <Route path="/practice" element={
          <Layout>
            <Practice />
          </Layout>
        } />
        {/* Add more routes here as we build them */}
      </Routes>
  
  
  )
}

export default Routing