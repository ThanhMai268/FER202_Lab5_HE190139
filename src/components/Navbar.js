import React from 'react'
import { Button } from 'react-bootstrap'

function Navbar() {
  return (
    <div className='d-flex justify-content-between align-items-center bg-dark text-white px-3 py-2 mb-3'>
      <h3 className='mb-0'><strong>Employee System</strong></h3>
      <div className='d-flex align-items-center gap-3'>
        <p className='mb-0'>Home Directory</p>
        <Button>+ Create Employee</Button>
      </div>
    </div>
  )
}

export default Navbar