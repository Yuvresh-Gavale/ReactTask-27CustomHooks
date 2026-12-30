// import { useState } from 'react'
import './App.css'
import useFetch from './hooks/useFetch'

function App() {

  const { data, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/photos'
  );
  return (
    <>
      <div className="w-full min-h-screen bg-black duration-200"
      // style={{ backgroundColor: color }}
      >
        <h1 className='fixed top-0 left-0 z-50 flex text-white w-full justify-center items-center bg-black '>Photos</h1>
        <div className="flex flex-wrap justify-center gap-5 p-5 pt-16">


          {loading && (
            <p className="text-white text-xl">Loading photos...</p>
          )}

          {error && (
            <p className="text-red-500 text-xl">{error}</p>
          )}

          {data && data.slice(0, 40).map((photo) => (
            <div
              key={photo.id}
              className="w-64 rounded-xl bg-white p-4"
            >
              <img
                src={photo.thumbnailUrl}
                alt={photo.title}
                className="w-full h-40 object-cover rounded-lg"
              />
              <h2 className="font-bold mt-3">
                Photo {photo.id}
              </h2>
              <p className="text-sm mt-1">
                {photo.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
export default App
