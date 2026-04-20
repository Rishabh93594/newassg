import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import './LandingPage.css'

const LandingPage = () => {
  return (
    <PageTransition>
      <div className="landing-page">
        <div className="landing-content">
          <div className="brand-section">
            <motion.div 
              className="logo-pattern"
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="10" fill="#FBD13E" />
                <circle cx="35" cy="30" r="8" fill="#FBD13E" />
                <circle cx="45" cy="45" r="9" fill="#FBD13E" />
                <circle cx="55" cy="65" r="7" fill="#FBD13E" />
                <circle cx="70" cy="80" r="11" fill="#FBD13E" />
                <circle cx="85" cy="40" r="12" fill="#FBD13E" />
                <circle cx="15" cy="75" r="8" fill="#FBD13E" />
              </svg>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Welcome to PopX
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Experience the next generation of team collaboration<br />and streamlined workflows.
            </motion.p>
          </div>
          
          <motion.div 
            className="action-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link to="/signup" className="btn btn-primary shadow">Create Account</Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link to="/login" className="btn btn-secondary">Already Registered? Login</Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}

export default LandingPage
