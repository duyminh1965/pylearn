import React from 'react';
import Headers from '../../components/Header';
import Footer from '@/components/Footer';

const RootLayout = ({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) => {
  return (
    <div className='relative flex flex-col'>
        <main className='relative flex '>          
            <section className="flex min-h-screen flex-1 flex-col px-4 sm:px-4">
              <div className="mx-auto flex w-full max-w-5xl flex-col max-sm:px-8 lg:px-8">                
                
                <div className="flex h-16 items-center justify-between bg-slate-900"> 
                  <Headers/>
                </div>
                <div className="flex flex-col md:pb-2">
                  {children}
                </div>
                <Footer/>
              </div>
            </section>
        </main>        
    </div>
  )
}

export default RootLayout