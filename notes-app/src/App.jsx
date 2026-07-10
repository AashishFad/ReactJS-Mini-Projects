import React, { useState } from 'react'

const App = () => {

const [title, setTitle] = useState('')

const [details, setDetails] = useState('')

const [task, setTask] = useState([])

  const submitHandler = (e) => {
      e.preventDefault()

   const copyTask = [...task];

   copyTask.push({title, details})

   setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
       const copyTask = [...task];

       copyTask.splice(idx, 1)
       setTask(copyTask)
  }
  
  return (
    <div className='h-screen lg:flex  bg-black text-white '>
       
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex lg: w-1/2 p-10 flex-col items-start gap-4  '>
          <h1 className='text-4xl font-bold'>Add Notes</h1> 

         {/* FIRST INPUT FOR HEADING */ }
          <input 
        type="text" 
        placeholder='Enter Notes Heading'
        className='px-5 w-full font-medium py-2 border-2 outline-none rounded '
        value={title}
        onChange={(e) => {
          setTitle(e.target.value)
        }}
     />

        {/* DETAILED INPUT */}
        <textarea
        type='text'
        className='px-5 w-full h-32 py-2 font-medium  border-2 flex items-start outline-none rounded '
        placeholder='Enter Details' 
        value={details}
        onChange={(e) => {
          setDetails(e.target.value)
          
        }}
        />

        <button className='bg-white active:bg-gray-400 w-full font-medium outline-none text-black px-5 py-2 rounded'>Add Notes</button>
      
      </form>
      <div className=' lg: w-1/2  lg:border-l-2 p-10'> 
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
       <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>

         {task.map(function(elem, idx) {

          return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 rounded-2xl text-black px-4 py-8 bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]">
            <div>
            <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
            <p className='mt-3 leading-tight font-medium text-gray-700'>{elem.details}</p>
          </div>
          <button onClick={() => {
            deleteNote(idx)
          }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
          </div>
         })}
       
       </div>
      </div>
    </div>
  )
}

export default App
