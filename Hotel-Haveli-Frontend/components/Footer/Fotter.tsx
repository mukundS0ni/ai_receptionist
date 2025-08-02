import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
      <footer className="text-gray-600 bg-yellow-600 bg-opacity-90 body-font">
  <div className="container flex flex-col flex-wrap px-5 py-24 mx-auto md:items-center lg:items-start md:flex-row md:flex-nowrap">
    <div className="flex-shrink-0 w-64 mx-auto mt-10 text-center md:mx-0 md:text-left md:mt-0">
      <a className="flex items-center justify-center font-medium text-gray-900 title-font md:justify-start">
        <img src="/logo.jpg" className="rounded-full w-14 h-14"/>
        <span className="ml-3 text-xl">THE&nbsp;HAWELI&nbsp;RESORT</span>
      </a>
      <p className="mt-2 text-sm font-semibold text-gray-800">Best Place for Marriage, Ring Ceremony, Conference, Birthday Party.</p>
      <p className="mt-2 text-sm font-bold text-gray-900">THE HAWELI RESORT & RESTAURANT, Narbdeshwar Nagar, Rambilash nagar, Bharthauli, Bihar 824101, India</p>
    
    </div>
    <div className="flex flex-wrap flex-grow order-first -mb-10 text-center md:pr-20 md:text-left">
      <div className="w-full px-4 lg:w-1/4 md:w-1/2">
        <h2 className="mb-3 text-xl font-semibold tracking-widest text-gray-900 title-font">HOME</h2>
        <nav className="flex flex-col gap-1 mb-10 list-none">
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/about">About</Link>
          </li>
          <li>
            <a className="text-gray-200 hover:text-gray-800" href="https://www.google.com/maps/place/Dev+mandir/@24.6852455,84.3020486,14z/data=!4m10!1m2!2m1!1sDev+Temple!3m6!1s0x398cf985ebf77ecd:0x1e2d2e1480a5b1a1!8m2!3d24.6852455!4d84.3401574!15sCgpEZXYgVGVtcGxlkgEMaGluZHVfdGVtcGxl4AEA!16s%2Fg%2F11sx0dlbf_?hl=en&entry=ttu">Google Reviews</a>
          </li>
          <li>
            <a className="text-gray-200 hover:text-gray-800" href="https://www.google.com/maps/place/Dev+mandir/@24.6852455,84.3020486,14z/data=!4m10!1m2!2m1!1sDev+Temple!3m6!1s0x398cf985ebf77ecd:0x1e2d2e1480a5b1a1!8m2!3d24.6852455!4d84.3401574!15sCgpEZXYgVGVtcGxlkgEMaGluZHVfdGVtcGxl4AEA!16s%2Fg%2F11sx0dlbf_?hl=en&entry=ttu">Get Directions</a>
          </li>
          <li>
            <a className="text-gray-200 hover:text-gray-800" href="https://www.google.com/maps/place/Dev+mandir/@24.6852455,84.3020486,14z/data=!4m10!1m2!2m1!1sDev+Temple!3m6!1s0x398cf985ebf77ecd:0x1e2d2e1480a5b1a1!8m2!3d24.6852455!4d84.3401574!15sCgpEZXYgVGVtcGxlkgEMaGluZHVfdGVtcGxl4AEA!16s%2Fg%2F11sx0dlbf_?hl=en&entry=ttu">Nearby Views</a>
          </li>
        </nav>
      </div>

      <div className="w-full px-4 lg:w-1/4 md:w-1/2">
        <h2 className="mb-3 text-xl font-semibold tracking-widest text-gray-900 title-font">SERVICES</h2>
        <nav className="flex flex-col gap-1 mb-10 list-none">
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/facilities">Facilities</Link>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/accommodation">Accommodations</Link>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href={"/events"}>Events</Link>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/restaurant">Restaurant</Link>
          </li>
        </nav>
      </div>
      <div className="w-full px-4 lg:w-1/4 md:w-1/2">
        <h2 className="mb-3 text-xl font-semibold tracking-widest text-gray-900 title-font">CUSTOMER HELP</h2>
        <nav className="flex flex-col gap-1 mb-10 list-none">
          <li>
            <a className="text-gray-200 hover:text-gray-800" href="https://www.google.com/search?q=the+haweli+resorts+bihar&rlz=1C1RXQR_enIN1065IN1065&oq=the+haweli+resorts+bihar&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIICAEQABgWGB7SAQg4MTgyajBqN6gCALACAA&sourceid=chrome&ie=UTF-8&lqi=#lrd=0x398cffda9ed112b7:0xfbd08bbf8248e7d8,3,,,,&rlimm=18145156553316558808">Add Reviews</a>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/specialoffers">Special Offers</Link>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/gallery">Gallery</Link>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/contact">Contact</Link>
          </li>
        </nav>
      </div>
      <div className="w-full px-4 lg:w-1/4 md:w-1/2">
        <h2 className="mb-3 text-xl font-semibold tracking-widest text-gray-900 title-font">POLICIES</h2>
        <nav className="flex flex-col gap-1 mb-10 list-none">
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/policy/support">Support</Link>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/policy/PrivacyPolicy">Privacy Policy</Link>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/policy/Cancellation&RefundPolicy">Cancellation & Refund Policy</Link>
          </li>
          <li>
            <Link className="text-gray-200 hover:text-gray-800" href="/policy/TermsofService">Terms of Service</Link>
          </li>
        </nav>
      </div>
    </div>
  </div>
  <div className="bg-yellow-300 bg-opacity-70">
    <div className="container flex flex-col flex-wrap px-5 py-4 mx-auto sm:flex-row">
      <p className="text-sm font-semibold text-center text-gray-500 sm:text-left">© 2023 THE HAWELI RESORT —
        <a href="https://www.instagram.com/thehaweliresorts/" rel="noopener noreferrer" className="ml-1 font-semibold text-gray-600" target="_blank">@thehaweliresorts</a>
      </p>
      <span className="inline-flex justify-center mt-2 sm:ml-auto sm:mt-0 sm:justify-start">
        <a className="text-gray-500" href="https://www.facebook.com/Thehaweliresort">
          <svg fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
          </svg>
        </a>
        <a className="ml-3 text-gray-500" href="https://twitter.com/thehaweliresort">
          <svg fill="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-5 h-5" viewBox="0 0 24 24">
            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
          </svg>
        </a>
        <a className="ml-3 text-gray-500" href="https://www.instagram.com/thehaweliresorts/">
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" className="w-5 h-5" viewBox="0 0 24 24">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
          </svg>
        </a>
        <a className="ml-3 text-gray-500" href="https://wa.me/+919718905221">
        <FaWhatsapp className="w-5 h-5"/>
        </a>
      </span>
    </div>
  </div>
</footer>
  );
};

export default Footer;
