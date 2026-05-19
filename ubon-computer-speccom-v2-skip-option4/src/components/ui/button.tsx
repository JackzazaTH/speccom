import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default'|'secondary'|'destructive', size?: 'default'|'icon' }
export const Button: React.FC<Props> = ({ variant='default', size='default', className='', ...props }) => {
  const v = variant==='secondary'
    ? 'bg-white/80 hover:bg-white text-slate-700 border border-slate-200/70 shadow-sm'
    : variant==='destructive'
      ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-200'
      : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-200'
  const s = size==='icon' ? 'p-2 rounded-xl' : 'px-4 py-2 rounded-2xl'
  return <button className={`${v} ${s} transition-all duration-200 active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed ${className}`} {...props} />
}
export default Button
