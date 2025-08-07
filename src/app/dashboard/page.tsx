import React from 'react'
import SalesPerformance from './salesPerformance/page'
import CustomerOverview from './customerOverview/page'

function layout() {
  return (
    <div className="mx-[150px] mt-10">
      <h1 className="font-bold text-[28px]">Dashboard</h1>
      <p className="text-[14px] text-[#333]">Overview of your sales performance.</p>
      <SalesPerformance />
      <CustomerOverview />
    </div>
  )
}

export default layout
