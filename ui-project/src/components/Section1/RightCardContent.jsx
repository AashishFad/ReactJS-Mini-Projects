import React from 'react'

const RightCardContent = (props) => {
  return (
   <div className='absolute top-0 left-0 h-full  w-full p-8 flex flex-col justify-between'>
        <h2 className='text-xl fontsemi-bold bg-white rounded-full h-12 w-12 flex justify-center items-center '>{props.id+1}</h2>
        <div>
            <p className='text-shadow-2xs leading-relaxed text-white mb-5 text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio cupiditate qui magnam modi dolor pariatur blanditiis minus sed voluptatum laborum, quis neque corporis obcaecati, dignissimos delectus ratione rem harum dolores.</p>
            <div className='flex justify-between'>
            <button className='bg-blue-600 text-white font-semibold px-8 py-2 rounded-full'>{props.tag}</button>
            <button className='bg-blue-600 text-white font-semibold px-4 py-3 rounded-full'><i 
            className="ri-arrow-right-line"></i></button>
        </div>
        </div>
      </div>
  )
}

export default RightCardContent
