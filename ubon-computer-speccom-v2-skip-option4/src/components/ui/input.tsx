import React from 'react'
export const Input = ({ className='', ...props }: React.InputHTMLAttributes<HTMLInputElement>) => <input className={`border border-slate-200/80 bg-white/85 rounded-xl px-3 py-2 w-full outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 transition ${className}`} {...props} />
export default Input
