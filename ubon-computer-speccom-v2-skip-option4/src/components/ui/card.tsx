import React from 'react'
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...props }) => <div className={`bg-white/85 backdrop-blur-md rounded-2xl border border-white/70 shadow-[0_10px_35px_-15px_rgba(15,23,42,0.35)] ${className}`} {...props} />
export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...props }) => <div className={`px-4 pt-4 ${className}`} {...props} />
export const CardTitle: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...props }) => <div className={`text-lg font-semibold ${className}`} {...props} />
export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className='', ...props }) => <div className={`px-4 pb-4 ${className}`} {...props} />
export default Card
