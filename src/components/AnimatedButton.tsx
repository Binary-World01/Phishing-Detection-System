import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface AnimatedButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'danger' | 'success' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  className?: string
  id?: string
  type?: 'button' | 'submit'
  icon?: ReactNode
}

const variantMap = {
  primary: 'btn-cyber',
  danger: 'btn-cyber btn-danger',
  success: 'btn-cyber btn-success',
  outline: 'btn-cyber',
}

const sizeMap = {
  sm: 'py-1.5 px-4 text-[11px]',
  md: 'py-2.5 px-6 text-xs',
  lg: 'py-3.5 px-10 text-sm',
}

export default function AnimatedButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled,
  className = '',
  id,
  type = 'button',
  icon,
}: AnimatedButtonProps) {
  return (
    <motion.button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.04, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`${variantMap[variant]} ${sizeMap[size]} flex items-center gap-2 ${
        disabled ? 'opacity-40 cursor-not-allowed' : ''
      } ${className}`}
    >
      {icon && <span className="icon-glow">{icon}</span>}
      {children}
    </motion.button>
  )
}
