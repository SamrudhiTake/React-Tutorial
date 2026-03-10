import React from 'react'

const RightCard = () => {
  return (
    <div className='h-full overflow-hidden relative w-80 bg-amber-600 rounded-4xl'>
        <img className='h-full w-full object-cover' src="https://images.unsplash.com/photo-1585554414787-09b821c321c0?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D"/>
        <div className='absolute top-0 left-0 h-full w-full bg-amber-200 '></div>
    </div>
  )
}

export default RightCard