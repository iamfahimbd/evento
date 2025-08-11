'use client'

import { useAuth } from '@/app/hooks/useAuth'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react'

export default function SignInOut() {
    const {auth,setAuth} = useAuth();
    const router = useRouter()

    function logOut(){
        setAuth(null);
        router.push('/login');
    }
  return (
    <div>
      {
        auth ? (
            <>
            <span className='mx-2'>Hello, <b className='text-green-600'>{auth?.name}</b>  </span>
            <span className='mx-1' >|</span>
            <a className=' cursor-pointer ' onClick={logOut}>Logout</a>
            </>
        ) : (<Link href="/login">Login</Link>)
      }
    </div>
  )
}
