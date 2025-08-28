import React from 'react'
import Welcome from '../components/Dashboard/Welcome'
import Stats from '../components/Dashboard/Stats'
import QuickLinks from '../components/Dashboard/QuickLinks'

const Dashboard = () => {
  return (
    <div>
      <Welcome/>
      <Stats/>
      <QuickLinks/>
    </div>
  )
}

export default Dashboard
