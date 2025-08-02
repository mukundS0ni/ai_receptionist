import type { AppProps } from 'next/app'
import "@/styles/globals.css"
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Fotter'
export default function App({ Component, pageProps }: AppProps) {
  
  return (
    <div className='w-full h-full bg-yellow-100 bg-opacity-50'>
  <Navbar/>
{/* @ts-ignore */}
  <Component {...pageProps} />
  <Footer />
  </div>
  )
}
