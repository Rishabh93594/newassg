import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import InputField from '../components/InputField'
import PageTransition from '../components/PageTransition'
import './Forms.css'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate('/profile')
  }

  return (
    <PageTransition>
      <div className="form-page">
        <div className="form-header">
          <h1>Signin to your PopX account</h1>
          <p>Welcome back! Login to access your personalized<br />dashboard and stay connected.</p>
        </div>
        
        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-fields-container">
            <InputField 
              label="Email Address" 
              placeholder="Enter email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <InputField 
              label="Password" 
              type="password"
              placeholder="Enter password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="submit-btn"
          >
            Login
          </motion.button>
        </form>
      </div>
    </PageTransition>
  )
}

export default LoginPage
