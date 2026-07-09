"use client";

import { useState } from "react";
import { Input, Button, Card } from "@heroui/react";
import { Eye, EyeClosed } from "@gravity-ui/icons";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";


export default function SignInPage() {

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);



  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");

  };



  const handleSubmit = async (e) => {

    e.preventDefault();


    if (!form.email || !form.password) {

      setError("All fields are required");
      return;

    }


    try {

      setLoading(true);


      const { error } = await authClient.signIn.email({

        email: form.email,

        password: form.password,

        callbackURL: "/",

      });
      



      if (error) {

        setError(error.message);
        return;

      }



      setSuccess("Login successful!");


    } catch (err) {

      setError("Something went wrong");


    } finally {

      setLoading(false);

    }

  };



  return (

    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">


      <Card className="w-full max-w-md p-8 bg-zinc-900 border border-zinc-800">


        <h1 className="text-2xl font-bold text-white text-center mb-6">
          Welcome Back
        </h1>



        {error && (

          <div className="mb-4 text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded text-sm">

            {error}

          </div>

        )}



        {success && (

          <div className="mb-4 text-green-400 bg-green-500/10 border border-green-500/20 p-3 rounded text-sm">

            {success}

          </div>

        )}



        <form onSubmit={handleSubmit} className="space-y-4">


          <Input
          className={'w-full'}
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />



          <div className="relative">


            <Input
            className={'w-full'}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />



            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-zinc-400"
            >

              {showPassword ? <EyeClosed /> : <Eye />}

            </button>


          </div>





          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >

            {loading ? "Signing In..." : "Sign In"}

          </Button>



        </form>





        <p className="text-center text-sm text-zinc-400 mt-6">

          Don't have an account?

          <Link href="/auth/signup" className="text-blue-400 ml-1 hover:underline">

            Create Account

          </Link>

        </p>





        <Link href="/" className="block text-center text-xs text-zinc-500 mt-3 hover:text-zinc-300">

          ← Back to Home

        </Link>


      </Card>


    </div>

  );
}