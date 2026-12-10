import type { ButtonHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import './Button.css'

type ButtonVariant = 'primary' | 'secondary'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}

type ButtonLinkProps = LinkProps & {
  variant?: ButtonVariant
}

function getButtonClassName(variant: ButtonVariant, className = '') {
  return ['button', `button--${variant}`, className].filter(Boolean).join(' ')
}

export function Button({
  className = '',
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      className={getButtonClassName(variant, className)}
      type={type}
      {...props}
    />
  )
}

export function ButtonLink({
  className = '',
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  return <Link className={getButtonClassName(variant, className)} {...props} />
}
