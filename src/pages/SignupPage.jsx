import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import InputField from '../components/InputField'
import PageTransition from '../components/PageTransition'
import './Forms.css'

const SignupPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'no'
  })
  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()
    navigate('/profile')
  }

  return (
    <PageTransition>
      <div className="form-page">
        <div className="form-header">
          <h1>Create your<br />PopX account</h1>
        </div>
        
        <form onSubmit={handleSignup} className="auth-form flex-grow">
          <div className="form-fields-container">
            <InputField 
              label="Full Name" 
              placeholder="Marry Doe" 
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              required
            />
            <InputField 
              label="Phone number" 
              placeholder="8839405627" 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
            <InputField 
              label="Email address" 
              placeholder="Marry@gmail.com" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            <InputField 
              label="Password" 
              type="password"
              placeholder="••••••••" 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
            <InputField 
              label="Company name" 
              placeholder="Enter company name" 
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
            />
          </div>
          
          <div className="radio-group-container">
            <p className="radio-title">Are you an Agency?<span className="required">*</span></p>
            <div className="radio-options">
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="isAgency" 
                  value="yes" 
                  checked={formData.isAgency === 'yes'}
                  onChange={(e) => setFormData({...formData, isAgency: e.target.value})}
                />
                <span className="custom-radio"></span>
                Yes
              </label>
              <label className="radio-label">
                <input 
                  type="radio" 
                  name="isAgency" 
                  value="no" 
                  checked={formData.isAgency === 'no'}
                  onChange={(e) => setFormData({...formData, isAgency: e.target.value})}
                />
                <span className="custom-radio"></span>
                No
              </label>
            </div>
          </div>
          
          <div className="form-footer">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              className="submit-btn"
            >
              Create Account
            </motion.button>
          </div>
        </form>
      </div>
    </PageTransition>
  )
}

export default SignupPage
