import React from 'react'
import '@/assets/styles/global.css'

export const metadata = {
  title: 'PropertPulse | Find Perfect Rentals',
  description: 'Discover your ideal rental property with PropertPulse.'
}

const MainLayout = ({ children }) => {
  return (
    <html lang="en">
        <body>
            <div>{children}</div> 
        </body>
    </html>
  )
}

export default MainLayout
