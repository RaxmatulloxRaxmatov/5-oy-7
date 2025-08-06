import React from 'react'
import { Loading2 } from '../assets/images'
const PageLoading = () => {
  return (
    <div className='fixed right-0 left-0 bottom-0 top-0 flex justify-center items-center'>
        <img src={Loading2} alt="" width={100} height={100}/>
    </div>
  )
}

export default PageLoading