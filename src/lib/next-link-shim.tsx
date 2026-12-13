import React from 'react'

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children?: React.ReactNode
}

export default function Link({ href, children, onClick, ...props }: LinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (href.startsWith('/')) e.preventDefault()
        onClick?.(e)
      }}
      {...props}
    >
      {children}
    </a>
  )
}
