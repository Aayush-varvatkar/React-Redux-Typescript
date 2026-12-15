import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from '../Components/Card'

const App = () => {

  const [displayData, setDisplayData] = useState([])
  const [count, setCount] = useState(1)

  const GETDATA = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${count}&limit=10`);
    setDisplayData(response.data);

  }

  useEffect(() => {

    GETDATA()
  }, [count])


  let printdata = <h3 className='top-1/2 left-1/2'>Loading..</h3>

  if (displayData.length > 0) {
    printdata = displayData.map((elem, idx) => {
      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }


  return (
    <div className='p-8'>

      {/* <button onClick={GETDATA}
        className='bg-amber-400 p-4 rounded-2xl active:scale-95'
      >
        GET DATA
      </button> */}

      <div className='flex flex-wrap gap-4 '>
        {printdata}
      </div>

      <div className='flex justify-center gap-5'>
        <button
          onClick={() => {
            if (count > 0) {
              setCount(count - 1)
              setDisplayData([])
            }
          }}
          className='bg-amber-400 p-4 rounded-2xl active:scale-95'
        >prev</button>

        <h3> {count} </h3>

        <button
          onClick={() => {
            setCount(count + 1)
            setDisplayData([])
          }}
          className='bg-amber-400 p-4 rounded-2xl active:scale-95'
        >Next</button>
      </div>
    </div>
  )
}

export default App
