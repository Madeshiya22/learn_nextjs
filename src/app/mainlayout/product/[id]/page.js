import React from 'react'

const One = async ({params}) => {
  const { id } = await params;

  return (
    <div>
        <h1 className='text-3xl font-bold underline'>Product {id} Page</h1>
    </div>
  )
}

export default One