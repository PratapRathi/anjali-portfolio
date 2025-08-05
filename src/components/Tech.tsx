import React from 'react'
import { BallCanvas } from './canvas'
import { technologies } from '@/lib/constants'

const Tech = () => {
  return (
    <section id="tech" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <div className='flex flex-row flex-wrap justify-center gap-10'>
        {technologies.map((technology) => (
        <div className='w-28 h-28' key={technology.name}>
          <BallCanvas icon={technology.icon} />
        </div>
      ))}
      </div>
    </section>
  )
}

export default Tech