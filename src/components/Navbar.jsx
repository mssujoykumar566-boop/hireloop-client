"use client";

import { useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@heroui/react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const {data:session, isPending } = useSession();
  console.log('session data in navbar',session , 'is pending', isPending)

const user = session?.user;

const handleSignOut = async () => {
  await signOut();
}

  const navLinks = [
    {
      name: "Browse Jobs",
      href: "/jobs",
    },
    {
      name: "Company",
      href: "/company",
    },
    {
      name: "Pricing",
      href: "/pricing",
    },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#202020]/80 backdrop-blur-lg">

      <header className="flex h-16 items-center justify-between px-6">


        <Link
          href="/"
          className="text-3xl font-extrabold"
        >
          <span className="text-blue-500">hire</span>
          <span className="text-orange-500">loop</span>
        </Link>


        <div className="hidden md:flex items-center gap-8">


          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-white/80 hover:text-white transition"
            >
              {item.name}
            </Link>
          ))}


          <span className="h-7 w-px bg-white/20"></span>


           {
           user ? 
           <>
           Hi, {user.name} !
           <Button variant="ghost" onClick={handleSignOut}>Sign Out</Button>
           </>
           : 
            <Link
              href="/auth/signin"
              className="text-indigo-400"
            >

              Sign In

            </Link>
            }



          <Link
             href="/auth/signup"
            className="rounded-xl bg-indigo-500 px-6 py-3 text-white font-semibold hover:bg-indigo-600"
          >
            Get Started
          </Link>


        </div>



        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white"
        >
          ☰
        </button>


      </header>




      {isMenuOpen && (

        <div className="md:hidden px-6 pb-5">


          <div className="flex flex-col gap-4">


            {navLinks.map((item) => (

              <Link
                key={item.name}
                href={item.href}
                className="text-white"
              >

                {item.name}

              </Link>

            ))}



           {
           user ? 
           <>
           Hi, {user.name} !
           <Button variant="ghost">Sign Out</Button>
           </>
           : 
            <Link
              href="/login"
              className="text-indigo-400"
            >

              Sign In

            </Link>
            }




            <Link
              href="/register"
              className="bg-indigo-500 text-white text-center rounded-xl py-3"
            >

              Get Started

            </Link>



          </div>


        </div>

      )}


    </nav>
  );
}