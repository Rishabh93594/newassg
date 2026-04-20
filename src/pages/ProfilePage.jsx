import React from 'react'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import './ProfilePage.css'

const ProfilePage = () => {
  return (
    <PageTransition>
      <div className="profile-page">
        <div className="profile-header">
          <h2>Account Settings</h2>
        </div>
        
        <div className="profile-content">
          <motion.div 
            className="user-info-section"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="user-avatar-container">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=128&q=80" 
                alt="User Avatar" 
              />
              <motion.div 
                className="camera-icon"
                whileHover={{ scale: 1.1 }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                  <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                  <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
                </svg>
              </motion.div>
            </div>
            <div className="user-details">
              <h3 className="user-name">Marry Doe</h3>
              <p className="user-email">Marry@Gmail.Com</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="profile-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p>
              Enthusiastic professional focused on building meaningful digital experiences. 
              Passionate about design systems, scalable architecture, and the intersection 
              of technology and human interaction.
            </p>
          </motion.div>
          
          <div className="divider"></div>
        </div>
      </div>
    </PageTransition>
  )
}

export default ProfilePage
