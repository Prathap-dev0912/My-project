import VerifyOtpPage from '@/modules/auth/pages/VerifyOtpPage'
import React, { Suspense } from 'react'

function page() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
      <VerifyOtpPage/>
      </Suspense>
    </div>
  )
}

export default page
