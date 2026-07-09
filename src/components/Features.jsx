"use client";


import { motion } from "framer-motion";

import { Card } from "@heroui/react";


import {
  Magnifier,
  ChartLine,
  Briefcase,
  Bookmark,
  Sparkles,
  FileText,
  Cube,
  ArrowUpRight,
} from "@gravity-ui/icons";





export default function Features() {



const features = [


{
title:"Smart Search",
desc:"Find your ideal job with advanced filters.",
icon:<Magnifier/>
},



{
title:"Salary Insights",
desc:"Get real salary data to negotiate confidently.",
icon:<ChartLine/>
},



{
title:"Top Companies",
desc:"Apply to verified companies that are hiring.",
icon:<Briefcase/>
},




{
title:"Saved Jobs",
desc:"Save jobs and manage your favorite opportunities.",
icon:<Bookmark/>
},





{
title:"One-Click Apply",
desc:"Apply faster with a simple application flow.",
icon:<Sparkles/>
},





{
title:"Resume Builder",
desc:"Create professional resumes with modern templates.",
icon:<FileText/>
},





{
title:"Skill Matching",
desc:"Discover jobs based on your skills and experience.",
icon:<Cube/>
},





{
title:"Career Growth",
desc:"Improve your career with helpful resources.",
icon:<ArrowUpRight/>
}



];







return (



<section className="bg-[#111111] text-white py-24">



<div className="max-w-7xl mx-auto px-6">







{/* Header */}



<div className="text-center mb-16">





<div className="flex justify-center items-center gap-3 text-gray-400 text-sm tracking-widest">



<span className="w-2 h-2 rounded-full bg-indigo-500"/>


FEATURES JOB


<span className="w-2 h-2 rounded-full bg-indigo-500"/>


</div>






<h2 className="mt-5 text-5xl md:text-6xl font-semibold leading-tight">


Everything you need

<br/>

to succeed


</h2>






</div>













{/* Feature Grid */}





<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">





{
features.map((item,index)=>(




<motion.div



key={item.title}



initial={{
opacity:0,
y:30
}}



whileInView={{
opacity:1,
y:0
}}



transition={{
duration:0.5,
delay:index * 0.08
}}



viewport={{
once:true
}}



>



<Card

className="bg-transparent border-none shadow-none flex flex-row gap-5"



>





<div className="w-16 h-16 shrink-0 rounded-xl bg-black border border-white/10 flex items-center justify-center text-purple-300">


{item.icon}


</div>








<div>


<h3 className="text-lg font-semibold">


{item.title}


</h3>





<p className="mt-2 text-sm text-gray-400 leading-6">


{item.desc}


</p>



</div>






</Card>




</motion.div>



))

}





</div>








</div>



</section>


);

}