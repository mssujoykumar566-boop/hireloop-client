"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Button, Card } from "@heroui/react";

import {
  ArrowRight,
  Pin,
  BriefcaseFill,
  Money,
  CircleDollar,
} from "@gravity-ui/icons";


import { useSession } from "@/lib/auth-client";



export default function FeaturedJobs() {


  const { data: session } = useSession();



  const jobs = [
    {
      id: "1",
      title: "Frontend Developer",
      desc: "Build modern responsive interfaces using latest frontend technologies.",
      location: "New York, USA",
      type: "Hybrid",
      salary: "€25–€40/hour",
    },


    {
      id: "2",
      title: "Backend Developer",
      desc: "Create scalable APIs and backend solutions for modern applications.",
      location: "London, UK",
      type: "Remote",
      salary: "€35–€55/hour",
    },


    {
      id: "3",
      title: "UI/UX Designer",
      desc: "Design beautiful user experiences for millions of users.",
      location: "Berlin, Germany",
      type: "Full Time",
      salary: "€30–€45/hour",
    },


    {
      id: "4",
      title: "Full Stack Developer",
      desc: "Develop complete web applications with modern tools.",
      location: "Dhaka, Bangladesh",
      type: "Hybrid",
      salary: "$40/hour",
    },


    {
      id: "5",
      title: "Data Scientist",
      desc: "Analyze data and build intelligent machine learning models.",
      location: "Toronto, Canada",
      type: "Remote",
      salary: "$60/hour",
    },


    {
      id: "6",
      title: "Software Engineer",
      desc: "Create reliable software with a professional engineering team.",
      location: "California, USA",
      type: "On Site",
      salary: "$70/hour",
    },

  ];






  const applyUrl = (id) => {

    if(!session){

      return `/login?callbackUrl=/jobs/${id}`;

    }


    return `/jobs/${id}/apply`;

  };








  return (


<section className="bg-black py-24 text-white">


<div className="max-w-7xl mx-auto px-6">





{/* Header */}


<div className="text-center mb-16">


<div className="flex justify-center items-center gap-3 text-gray-400 tracking-widest">


<span className="w-2 h-2 rounded-full bg-indigo-500"/>

SMART JOB DISCOVERY

<span className="w-2 h-2 rounded-full bg-indigo-500"/>


</div>





<h2 className="mt-5 text-5xl md:text-6xl font-semibold">


The roles you'd never

<br/>

find by searching


</h2>


</div>











{/* Jobs */}



<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">





{
jobs.map((job,index)=>(



<motion.div


key={job.id}


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:.5,
delay:index*.1
}}


viewport={{
once:true
}}



>


<Card className="bg-[#171717] border border-white/10 rounded-3xl p-6 h-full">






<h3 className="text-2xl font-semibold">

{job.title}

</h3>






<p className="mt-3 text-gray-400 leading-6">

{job.desc}

</p>









<div className="flex flex-wrap gap-3 mt-6">



<div className="bg-white/5 px-3 py-2 rounded-full flex items-center gap-2 text-sm">


<Pin className="w-4 h-4 text-purple-400"/>


{job.location}


</div>







<div className="bg-white/5 px-3 py-2 rounded-full flex items-center gap-2 text-sm">


<BriefcaseFill className="w-4 h-4 text-purple-400"/>


{job.type}


</div>








<div className="bg-white/5 px-3 py-2 rounded-full flex items-center gap-2 text-sm">


<CircleDollar className="w-4 h-4 text-purple-400"/>


{job.salary}


</div>




</div>









<div className="mt-8">


<Link href={applyUrl(job.id)}>


<Button

className="w-full"

color="primary"

>

Apply Now

<ArrowRight/>

</Button>


</Link>



</div>






</Card>



</motion.div>



))

}





</div>









<div className="flex justify-center mt-12">


<Link href="/jobs">


<Button

size="lg"

className="bg-white text-black"

>


View all job open


</Button>


</Link>


</div>





</div>


</section>


  );

}