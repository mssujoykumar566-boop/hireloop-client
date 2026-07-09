"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import {
  CrownDiamond,
  ChartColumn,
  Thunderbolt,
  CirclePlus,
  ArrowRight,
} from "@gravity-ui/icons";

import { Card, Button } from "@heroui/react";

import { useSession } from "@/lib/auth-client";


export default function Pricing() {

  const { data: session } = useSession();

  const [yearly, setYearly] = useState(false);


  const plans = [
    {
      name: "Free",
      price: 0,
      icon: <CrownDiamond />,
      desc: "Start building your career journey",
      features: [
        "Browse jobs",
        "Basic profile",
        "Email notifications",
        "Save jobs",
      ],
    },

    {
      name: "Pro",
      price: 29,
      popular: true,
      icon: <ChartColumn />,
      desc: "Everything you need to grow faster",
      features: [
        "Unlimited applications",
        "Priority applications",
        "Salary insights",
        "Application tracking",
      ],
    },

    {
      name: "Enterprise",
      price: 99,
      icon: <Thunderbolt />,
      desc: "Advanced tools for companies",
      features: [
        "Unlimited job posts",
        "ATS System",
        "Team collaboration",
        "Analytics dashboard",
      ],
    },
  ];



  const checkout = (plan) => {
    if (!session) {
      return "/login?callbackUrl=/pricing";
    }

    return `/dashboard/billing?plan=${plan}`;
  };



  return (
    <section className="bg-black text-white py-24">

      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center">


          <div className="flex justify-center items-center gap-3 text-gray-400 text-sm tracking-widest">
            <span className="w-2 h-2 bg-indigo-500 rounded-full" />
            PRICING
            <span className="w-2 h-2 bg-indigo-500 rounded-full" />
          </div>



          <h2 className="mt-6 text-5xl md:text-6xl font-semibold">
            Pay for the leverage
            <br />
            not the listings
          </h2>




          <div className="mt-12 flex justify-center">

            <div className="bg-[#1f1f1f] p-1 rounded-full flex">


              <Button
                onPress={() => setYearly(false)}
                className={`rounded-full px-7 ${!yearly ? "bg-white text-black" : "bg-transparent text-white"}`}
              >
                Monthly
              </Button>



              <Button
                onPress={() => setYearly(true)}
                className={`rounded-full px-7 ${yearly ? "bg-white text-black" : "bg-transparent text-white"}`}
              >
                Yearly

                <span className="ml-2 bg-purple-600 px-2 rounded-full text-xs">
                  25%
                </span>

              </Button>


            </div>

          </div>


        </div>





        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">


          {plans.map((plan,index)=>(


            <motion.div
              key={plan.name}
              initial={{opacity:0,y:30}}
              whileInView={{opacity:1,y:0}}
              transition={{duration:0.5,delay:index*0.1}}
              viewport={{once:true}}
              className="w-full md:w-[360px] h-[470px]"
            >



              <Card
                className={`h-full rounded-3xl p-7 border flex flex-col justify-between ${plan.popular ? "bg-[#191919] border-white/20" : "bg-[#101010] border-white/10"}`}
              >


                <div>


                  <div className="flex justify-between items-center">


                    <div className="flex items-center gap-3">

                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-purple-400">
                        {plan.icon}
                      </div>


                      <h3 className="text-2xl font-semibold">
                        {plan.name}
                      </h3>


                    </div>



                    {plan.popular && (
                      <span className="bg-purple-600 px-3 py-1 rounded-full text-xs">
                        Popular
                      </span>
                    )}


                  </div>





                  <div className="mt-8">

                    <span className="text-6xl font-bold">
                      ${yearly ? plan.price * 10 : plan.price}
                    </span>

                    <span className="text-gray-400">
                      /month
                    </span>

                  </div>




                  <p className="mt-6 text-gray-400">
                    {plan.desc}
                  </p>




                  <ul className="mt-8 space-y-4 text-gray-300">

                    {plan.features.map((feature)=>(

                      <li key={feature} className="flex items-center gap-3">

                        <CirclePlus className="w-5 h-5 text-purple-400" />

                        {feature}

                      </li>

                    ))}

                  </ul>



                </div>





                <Link href={checkout(plan.name)}>

                  <Button
                    className={`w-full h-12 rounded-xl flex justify-center gap-3 ${plan.popular ? "bg-white text-black" : "bg-white/10 text-white"}`}
                  >

                    Choose This Plan

                    <ArrowRight />

                  </Button>

                </Link>



              </Card>


            </motion.div>


          ))}


        </div>


      </div>


    </section>
  );
}