import React from 'react'

const Logout = ({onLogout}) => {
  return (
    <div>
       <button
              onClick={() =>onLogout()}
              className="text-xs font-semibold text-danger bg-transparent border-none cursor-pointer hover:opacity-70 transition-opacity"
              ><span className="flex-1 text-sm  p-3 rounded-md bg-gradient-to-r from-brand to-purple text-dark font-semibold truncate">Logout</span>
              </button>
    </div>
  )
}

export default Logout
