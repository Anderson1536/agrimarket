
import { Leaf } from 'lucide-react'
import './Logo.css'

interface LogoProps {
  size?: 'small' | 'medium' | 'large'
}

function Logo({ size = 'medium' }: LogoProps) {
  return (
    <div className={`brand-logo brand-logo--${size}`}>
      <div className="brand-logo-icon" aria-hidden="true">
        <Leaf />
      </div>

      <span className="brand-logo-name">
        Agri<span>Market</span>
      </span>
    </div>
  )
}

export default Logo
