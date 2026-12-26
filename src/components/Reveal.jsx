import { useReveal } from '../hooks/animatii.js'

// Ambalaj care aplica o animatie de aparitie la scroll.
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  className = '',
  ...rest
}) {
  const [ref, vizibil] = useReveal()

  return (
    <Tag
      ref={ref}
      className={`reveal ${vizibil ? 'is-vizibil' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
