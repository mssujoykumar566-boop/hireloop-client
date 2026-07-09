"use client";

import Link from "next/link";

import {
  LogoFacebook,
  LogoGithub,
  LogoLinkedin,
  
} from "@gravity-ui/icons";


export default function Footer() {


  return (

    <footer className="bg-[#020207] text-white border-t border-white/10">


      <div className="max-w-7xl mx-auto px-6 py-16">


        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">





          {/* Brand */}


          <div className="flex flex-col items-center">


            <Link
              href="/"
              className="text-4xl font-extrabold"
            >


              <span className="text-blue-500">
                hire
              </span>


              <span className="text-orange-500">
                loop
              </span>


            </Link>





            <p className="mt-6 text-gray-400 leading-7 max-w-xs mx-auto">

              The AI-native career platform.
              Built for people who take their work seriously.

            </p>





            {/* Social Icons */}


            <div className="flex gap-4 mt-10 justify-center">


              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-indigo-500 transition"
              >

                <LogoFacebook />

              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-indigo-500 transition"
              >

                <LogoGithub />

              </a>





              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-indigo-500 transition"
              >

                <LogoLinkedin />

              </a>


            </div>


          </div>









          {/* Product */}


          <div>


            <h3 className="text-indigo-400 font-semibold mb-6">

              Product

            </h3>



            <ul className="space-y-4 text-gray-400">


              <li>

                <Link href="/jobs">
                  Job Discovery
                </Link>

              </li>


              <li>

                <Link href="/companies">
                  Companies
                </Link>

              </li>


              <li>

                <Link href="/pricing">
                  Pricing
                </Link>

              </li>


              <li>

                <Link href="#">
                  Salary Data
                </Link>

              </li>


            </ul>


          </div>









          {/* Navigation */}


          <div>


            <h3 className="text-indigo-400 font-semibold mb-6">

              Navigation

            </h3>




            <ul className="space-y-4 text-gray-400">


              <li>

                <Link href="#">
                  Help Center
                </Link>

              </li>



              <li>

                <Link href="#">
                  Career Library
                </Link>

              </li>



              <li>

                <Link href="#">
                  Contact
                </Link>

              </li>


            </ul>



          </div>









          {/* Resources */}


          <div>


            <h3 className="text-indigo-400 font-semibold mb-6">

              Resources

            </h3>




            <ul className="space-y-4 text-gray-400">


              <li>

                <Link href="#">
                  Brand Guideline
                </Link>

              </li>



              <li>

                <Link href="#">
                  Newsroom
                </Link>

              </li>



              <li>

                <Link href="#">
                  Support
                </Link>

              </li>


            </ul>



          </div>





        </div>









        {/* Bottom */}



        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-center items-center gap-5 text-gray-500 text-center">


          <p>

            © 2026 HireLoop. All rights reserved.

          </p>




          <div className="flex gap-6">


            <Link href="#">

              Terms & Policy

            </Link>



            <Link href="#">

              Privacy Guideline

            </Link>



          </div>


        </div>




      </div>



    </footer>

  );
}