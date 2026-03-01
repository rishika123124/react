import React from "react"
import { useState } from "react";
export default function Home() {
  //hooks are used to manage state and side effects in functional components. They allow you to use state and other React features without writing a class component.
  let[count,setCount]=useState(0);
  
  let changeCount=()=>{
    setCount(count+1);
  }
    return (
        <section>
            <h2 className="text-2xl font-bold text-heading pt-10">Welcome to Our Home Page{count}</h2>
            <p className=" text-center mt-4 text-body">
                This is the home page of our website. Here you can find the latest news, updates, and featured content. We are committed to providing you with the best experience possible. Stay tuned for more exciting features and offerings!
            </p>
            <button className="p-3 bg-pink-500 text-white mt-5" onClick={changeCount}>Change here</button>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-20 max-w-screen-xl mx-auto">
                <Productcard />
                <Productcard />
                <Productcard />
                <Productcard />
                <Productcard />
                <Productcard />
                <Productcard />
                <Productcard />
                </div>
                 <h2 className="text-2xl font-bold text-heading pt-10">Welcome to Our Home Page</h2>
            <p className=" text-center mt-4 text-body">
                This is the home page of our website. Here you can find the latest news, updates, and featured content. We are committed to providing you with the best experience possible. Stay tuned for more exciting features and offerings!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-20 max-w-screen-xl mx-auto">
                <Productcard />
                <Productcard />
                <Productcard />
                <Productcard />
         </div>
        </section>
    )
}

function Productcard() {
    return (
        <div>
            <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs">
  <a href="#">
    <img className="rounded-base" src="https://m.media-amazon.com/images/I/61vihvwHdBL._AC_SY400_.jpg" alt="" />
  </a>
  <a href="#">
    <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading">
      Streamlining your design process today.
    </h5>
  </a>
  <p className="mb-6 text-body">
    In today’s fast-paced digital landscape, fostering seamless collaboration
    among Developers and IT Operations.
  </p>
  <a
    href="#"
    className="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
  >
    Read more
    <svg
      className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 12H5m14 0-4 4m4-4-4-4"
      />
    </svg>
  </a>
</div>

           

      
</div>

    )
}