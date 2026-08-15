'use client';

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import login from "@/public/login.png";
import { Eye, EyeOff } from "lucide-react";

export default function Page() {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm({
    defaultValues: {
      password: "",
    },
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4 py-6 sm:px-6 lg:px-10">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl flex flex-col md:flex-row overflow-hidden">

        {/* ✅ الفورم */}
        <div className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-center relative z-10">
          <div className="mb-8 text-center md:text-left">
            <img
              src="/logo (2).png"
              alt="Logo"
              className="mx-auto md:mx-0 w-24 md:w-20 mb-6"
            />

            <Link
              href="/auth/login"
              className="inline-block mb-6 text-sm text-main hover:underline"
            >
              <i className="fa-solid fa-backward mr-2"></i> Back to login
            </Link>

            <h2 className="text-2xl md:text-3xl font-semibold mb-3 text-gray-800">
              Verify Code
            </h2>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-sm">
              An authentication code has been sent to your email.
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit((data) => console.log(data))} className="w-full">
              {/* Code Field */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-700 text-sm md:text-base">
                      Enter Code
                    </FormLabel>
                    <FormControl>
                      <div className="relative w-full mt-2 mb-4">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter verification code"
                          className="peer w-full border border-gray-400 rounded-md px-3 pt-3 pb-2 text-gray-900
                                     placeholder-transparent focus:border-blue-600 focus:ring-1 focus:ring-blue-600 focus:outline-none transition-all duration-200 text-sm sm:text-base"
                          {...field}
                        />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="mt-4 w-full bg-main text-white py-2 rounded-md hover:bg-main/90 transition text-sm sm:text-base"
              >
                Verify
              </Button>

              <p className="text-gray-500 text-sm text-center mt-4">
                Didn’t receive a code?{" "}
                <span className="text-red-500 hover:underline cursor-pointer">
                  Resend
                </span>
              </p>
            </form>
          </Form>
        </div>

        {/* ✅ الصورة */}
        <div className="hidden md:block md:w-1/2 relative bg-gray-100">
          <Image
            src={login}
            alt="Verify Code Illustration"
            fill
            className="object-cover rounded-r-2xl"
            priority
          />
        </div>
      </div>
    </div>
  );
}
