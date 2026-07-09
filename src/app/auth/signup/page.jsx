"use client";


import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import {
  Eye,
  EyeClosed,
  User,
  Briefcase,
  BriefcaseFill,
  PersonFill,
} from "@gravity-ui/icons";

import {Description, Label, Radio, RadioGroup} from "@heroui/react";

import {
  Card,
  Input,
  Button,

} from "@heroui/react";


import { authClient } from "@/lib/auth-client";





export default function SignupPage(){


const [form,setForm]=useState({

name:"",
email:"",
password:"",
confirmPassword:"",
role:"seeker"

});



const [showPassword,setShowPassword]=useState(false);
const [showConfirm,setShowConfirm]=useState(false);

const [loading,setLoading]=useState(false);

const [error,setError]=useState("");

const [success,setSuccess]=useState("");

const [role, setRole] = useState('seeker')





const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

setError("");
setSuccess("");

};






const handleSignupPage=async(e)=>{


e.preventDefault();



if(
!form.name ||
!form.email ||
!form.password ||
!form.confirmPassword
){

setError("All fields are required");
return;

}




if(form.password.length < 6){

setError("Password must be 6 characters");
return;

}




if(form.password !== form.confirmPassword){

setError("Password not matched");
return;

}




try{


setLoading(true);



const {error}=await authClient.signUp.email({


name:form.name,

email:form.email,

password:form.password,

role,

callbackURL:"/",



});





if(error){

setError(error.message);
return;

}





setSuccess("Account created successfully");


window.location.href="/";




}catch(err){

setError("Something went wrong");


}finally{


setLoading(false);

}


};







return (



<div className="min-h-screen bg-black flex items-center justify-center px-5">



<motion.div

initial={{opacity:0,y:40}}

animate={{opacity:1,y:0}}

transition={{duration:.5}}

className="w-full max-w-md"

>



<Card className="bg-[#111] border border-white/10 p-8 rounded-3xl">





<div className="text-center mb-8">



<h1 className="text-3xl font-bold text-white">

Create Account

</h1>



<p className="text-gray-400 mt-2">

Join HireLoop and start your journey

</p>


</div>








{error && (

<div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl mb-4 text-sm">

{error}

</div>

)}





{success && (

<div className="bg-green-500/10 border border-green-500/20 text-green-400 p-3 rounded-xl mb-4 text-sm">

{success}

</div>

)}







<form 
onSubmit={handleSignupPage}
className="space-y-5"
>






<Input

name="name"

value={form.name}

onChange={handleChange}

placeholder="Full Name"

className="w-full"

/>






<Input

name="email"

type="email"

value={form.email}

onChange={handleChange}

placeholder="Email Address"

className="w-full"

/>







<div className="relative">


<Input

name="password"

type={showPassword?"text":"password"}

value={form.password}

onChange={handleChange}

placeholder="Password"

className="w-full"

/>




<button

type="button"

onClick={()=>setShowPassword(!showPassword)}

className="absolute right-3 top-3 text-gray-400"

>

{
showPassword
?
<EyeClosed/>
:
<Eye/>
}


</button>



</div>







<div className="relative">


<Input

name="confirmPassword"

type={showConfirm?"text":"password"}

value={form.confirmPassword}

onChange={handleChange}

placeholder="Confirm Password"

className="w-full"

/>




<button

type="button"

onClick={()=>setShowConfirm(!showConfirm)}

className="absolute right-3 top-3 text-gray-400"

>

{
showConfirm
?
<EyeClosed/>
:
<Eye/>
}


</button>



</div>










<div className="flex flex-col gap-4">
      <Label>Subscription plan</Label>
      <RadioGroup onChange={value => setRole(value)} defaultValue="seeker" name="role" orientation="horizontal">
        <Radio  value="seeker">
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>
          <Radio.Content>
            <Label>Job Seeker</Label>
            <Description>For side projects</Description>
          </Radio.Content>
        </Radio>
        <Radio value="recruiter">
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>
          <Radio.Content>
            <Label>Recruiter</Label>
            
          </Radio.Content>
        </Radio>
        
      </RadioGroup>
    </div>









<Button

type="submit"

isLoading={loading}

className="w-full bg-indigo-600 text-white rounded-xl h-12"

>

{
loading
?
"Creating..."
:
"Create Account"
}


</Button>





</form>









<p className="text-center text-gray-400 mt-6 text-sm">


Already have account?


<Link

href="/auth/signin"

className="text-indigo-400 ml-2"

>

Sign In

</Link>


</p>








<Link

href="/"

className="block text-center mt-4 text-sm text-gray-500"

>

← Back Home

</Link>






</Card>


</motion.div>



</div>


);


}