import React from 'react'
import Hero from './(home)/components/Hero/Hero'
import Ethical from './(home)/components/Ethical/Ethical'
import TheBest from './(home)/components/TheBest/TheBest'
import Certificate from './(home)/components/Certificate/Certificate'
import Company from './(home)/components/Company/Company'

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