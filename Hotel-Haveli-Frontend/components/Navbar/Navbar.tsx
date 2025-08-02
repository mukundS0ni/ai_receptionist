import Link from 'next/link';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MdMenu } from "react-icons/md";


const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 z-30 w-full p-4 text-black bg-yellow-600 bg-opacity-70">
      <div className="container flex h-[40px] items-center justify-between font-semibold">
        <Link href="/" className='flex flex-row items-center justify-center gap-2'>
          <img src='/logo.jpg' className='w-12 h-12 rounded-full'/>
          <p className="text-lg font-bold rounded-xl sm:text-xl">THE&nbsp;HAWELI&nbsp;RESORT</p>
        </Link>
        <div className="flex flex-row items-center justify-center space-x-4">
          <div className='hidden space-x-4 sm:flex sm:flex-row sm:justify-center sm:items-center '>
            <Link href="/about">
              <p className='hover:underline'>ABOUT</p>
            </Link>
            <Link href="/accommodation">
              <p className='hover:underline'>ACCOMMODATION</p>
            </Link>
            <Link href="/restaurant">
              <p className='hover:underline'>RESTAURANT</p>
            </Link>
            <Link href="/events">
              <p className='hover:underline'>EVENTS</p>
            </Link>
            {/* <Link href="#">
          <p className='hover:underline'>Our Services</p>
          </Link> */}
            <Link href="/facilities">
              <p className='hover:underline'>FACILITIES</p>
            </Link>
            <Link href="/specialoffers">
              <p className='hover:underline'>SPECIAL OFFERS</p>
            </Link>
            <Link href="/gallery">
              <p className='hover:underline'>GALLERY</p>
            </Link>
            <Link href="/contact">
              <p className='hover:underline'>CONTACT</p>
            </Link>
            <Link href={"/booking"}>
              <Button className='hover:bg-yellow-700'>BOOK NOW</Button>
            </Link>
          </div>
          <div className='block sm:hidden'>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full text-center text-black bg-white border-2 border-black"><MdMenu /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="mr-2 w-36">

                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Link href="/about">
                      <p className='text-center hover:underline'>ABOUT</p>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/accommodation">
                      <p className='hover:underline'>ACCOMMODATION</p>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/restaurant">
                      <p className='hover:underline'>RESTAURANT</p>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/events">
                      <p className='hover:underline'>EVENTS</p>
                    </Link>
                  </DropdownMenuItem>
                  {/* Uncomment the following lines when you have Services and Facilities pages */}
                  {/* <DropdownMenuItem>
                  <Link href="#">
                    <p className='hover:underline'>Our Services</p>
                  </Link>
                </DropdownMenuItem> */}
                <DropdownMenuItem>
                  <Link href="/facilities">
                    <p className='hover:underline'>FACILITIES</p>
                  </Link>
                </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/specialoffers">
                      <p className='hover:underline'>SPECIAL OFFERS</p>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/gallery">
                      <p className='hover:underline'>GALLERY</p>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/contact">
                      <p className='hover:underline'>CONTACT</p>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <div className='flex justify-center w-full mt-2'>
                  <Link href="/booking">
                    <Button className='hover:bg-yellow-700'>Book Now</Button>
                  </Link>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
