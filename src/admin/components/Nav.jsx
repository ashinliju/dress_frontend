import React from 'react'
import { Button, Navbar, NavbarBrand, NavbarLink } from "flowbite-react";
import { Link } from "react-router-dom";

export default function Nav() {

const token = sessionStorage.getItem("userToken");
  const handleLogout = () => {
  sessionStorage.removeItem("userData");
  sessionStorage.removeItem("userToken");
  navigate("/");
};
  return (
    <div>
          <Navbar
      fluid
      rounded
      className="relative border-b border-purple-100 bg-white px-4 py-3 shadow-sm sm:px-6"
    >
      <NavbarBrand href="/" className="gap-2">
        <img
          src="https://img.freepik.com/premium-vector/man-clothing-store-logo_752850-817.jpg"
          className="h-10 w-10 rounded-full object-cover"
          alt="Boutique logo"
        />
        <span className="whitespace-nowrap text-xl font-bold tracking-tight text-purple-900 sm:text-2xl">
          Boutigue
        </span>
      </NavbarBrand>

      <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 sm:flex sm:gap-3">
        <Link to="/admindashboard" className="rounded-lg px-3 py-2 font-medium text-purple-900 hover:bg-purple-50 hover:text-purple-700">
          Home
        </Link>
        {/* <a href="/about" className="rounded-lg px-3 py-2 font-medium text-purple-900 hover:bg-purple-50 hover:text-purple-700">
          About
        </a> */}
        <Link to="/admindadd" className="rounded-lg px-3 py-2 font-medium text-purple-900 hover:bg-purple-50 hover:text-purple-700">
          Add Collections
        </Link>
      </nav>

{
  token ?
             <Button onClick={handleLogout}
        href="/login"
        className="ml-auto bg-purple-700 text-white hover:bg-purple-800 focus:ring-4 focus:ring-purple-200"
      >
        Logout
      </Button>
      :
            <Button
        href="/login"
        className="ml-auto bg-purple-700 text-white hover:bg-purple-800 focus:ring-4 focus:ring-purple-200"
      >
        Login
      </Button>

}
    </Navbar>
    </div>
  )
}
