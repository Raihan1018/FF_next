import React from 'react'

import Hero from './(pages)/(home)/components/Hero/Hero'
import Ethical from './(pages)/(home)/components/Ethical/Ethical'
import TheBest from './(pages)/(home)/components/TheBest/TheBest'
import Certificate from './(pages)/(home)/components/Certificate/Certificate'
import Company from './(pages)/(home)/components/Company/Company'

const page = () => {
  return (
    <div>
      <title>Home</title>
      <Hero/>
      <Ethical/>
      <TheBest/>
      <Certificate/>
      <Company/>
    </div>
  )
}

export default page