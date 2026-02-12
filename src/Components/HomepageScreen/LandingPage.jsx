import React from 'react'
import blob from '../../assets/blobanimation.svg'

function LandingPage() { 
  return ( 
    <div className="landingContainer container">
    <img src={blob} alt="" className='blob_a blob1' />
    <img src={blob} alt="" className='blob_a blob2' />
        <div className="landingInfo">
            <h1>MultiCodeX</h1>
            <p>Your all-in-one smart coding workspace</p>
        </div>
    </div>
  )
}

export default LandingPage