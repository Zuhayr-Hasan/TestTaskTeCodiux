import React from 'react'
import SalesPerformance from './salesPerformance/page'
import CustomerOverview from './customerOverview/page'

function layout() {
  return (
    <div>
      <h1 className="font-bold text-[50px]">Dashboard</h1>
      <p>Overview of your sales performance.</p>
      <SalesPerformance />
      <CustomerOverview />
    </div>
  )
}

export default layout
