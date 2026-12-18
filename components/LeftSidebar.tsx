"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { sidebarLinks } from './contents';

const LeftSidebar = () => {
  const pathname = usePathname();    
    
  return (
    <section className='max-md:hidden lg:w-67.5 lg:pl-8 left_sidebar h[calc(100vh-5px)]'>
      <nav className='flex flex-col gap-2'>
        {/* <Link href="/" className='flex clacursor-pointer items-center gap-1 pb-10 max-lg:justify-center'>
          <Image src="/icons/logo.svg" alt="logo" width={40} height={40} />
          <h1 className='text-2xl font-extrabold max-lg:hidden'>Simple Is Ai</h1>
        </Link> */}
        {sidebarLinks.map(({route, label, imgURL }) => {
          const isActive = pathname === route || pathname.startsWith(`${route}/`);

          return <Link href={route} key={label} className={`flex gap-3 items-center p-4 max-lg' ${isActive && 'bg-linear-to-br from-blue-400 to-purple-500 rounded-full shadow-amber-500 text-white'}`}>
              
              <p>{label}</p>
          </Link>
        })}
      </nav>
      
    </section>
  )
}

export default LeftSidebar


