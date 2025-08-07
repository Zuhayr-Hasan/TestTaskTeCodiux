import React from 'react'
import { Search, Bell } from 'lucide-react'

function Index() {
    return (
        <div className="flex justify-between items-center p-4 bg-white shadow-md px-12">
            {/* Left Side */}
            <h2 className="text-xl font-semibold">Test Task</h2>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
                {/* Search bar with icon inside */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                        type="text"
                        placeholder="Search"
                        className="pl-10 pr-4 py-2 rounded-lg bg-[#eee] text-sm outline-none"
                    />
                </div>

                {/* Bell Icon */}
                <div className="bg-[#eee] p-3 rounded-[50vh]">
                <Bell className="text-gray-600" size={18} />
                </div>
            </div>
        </div>
    )
}

export default Index
