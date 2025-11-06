import React from 'react'

export default function InputField({label,type,name,value,onChange,placeholder}) {
  return (
    <div className="mb-5">
        <label className="block text-gray-700 font-medium mb-1">{label}</label>
        <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-2 rounded-lg-bg-white/80 border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 outline-none transition-all"
        />

      
    </div>
    
  )
}
