import React from 'react'
import { motion } from 'framer-motion'

const InputField = ({ label, type = 'text', placeholder, value, onChange, required = false, name }) => {
  return (
    <div className="input-group">
      <label className="input-label">
        {label}{required && <span className="required">*</span>}
      </label>
      <motion.input
        whileFocus={{ boxShadow: "0 0 0 2px var(--primary-faint)" }}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="custom-input"
        required={required}
      />
    </div>
  )
}

export default InputField
