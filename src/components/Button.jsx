import { Link } from 'react-router-dom'

function Button({ children, to, href, variant = 'primary', className = '', ...props }) {
  const classes = `button button-${variant} ${className}`.trim()

  if (href) {
    return (
      <a className={classes} href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    )
  }

  if (to) {
    return (
      <Link className={classes} to={to}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} type="button" {...props}>
      {children}
    </button>
  )
}

export default Button
