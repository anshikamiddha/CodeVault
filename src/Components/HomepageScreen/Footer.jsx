import React from 'react'

function Footer() {
    const date = new Date();
    const year = date.getFullYear();
  return (
    <> 
        <div class="wave-container wave">
            <p>© {year}, Crafted with ❤️ by <span className='footer_faizan'>Anshika Middha</span></p>
        </div>
    </>
  )
}

export default Footer