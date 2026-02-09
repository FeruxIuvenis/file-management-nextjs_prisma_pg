import { sampleImages } from '@/src/utils/constants'
import Image from 'next/image'
import React from 'react'

const ImagesHomePage = () => {
  return (
    <div>
      {
            sampleImages.map(image => (
                  <div key={image.id} className='relative'>
                        <div className='w-full h-full'>
                          <Image src={"http://localhost:3000/"} alt={image.description} fill/>
                        </div>
                        <footer>
                          
                        </footer>
                  </div>
            ))
      }
    </div>
  )
}

export default ImagesHomePage