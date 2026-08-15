// "use client";

// import { signIn } from "next-auth/react";
// import Image from "next/image";
// import logo from "@/public/Picsart_25-11-23_21-40-53-171.png";
// import google from "@/public/google.png";

// export default function ReceptionLogin() {
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#11A4D420] to-white p-4">
      
//       {/* Card */}
//       <div className="relative w-full max-w-md bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-8 flex flex-col items-center text-center animate-fadeIn">
        
//         {/* Logo */}
// <Image 
//   src={logo} 
//   alt="Clinic Logo" 
//   className="w-28 mb-6 bg-transparent"
// />

//         {/* Welcome Text */}
//         <h1 className="text-4xl font-bold text-[#11A4D4] mb-2">
//           Welcome to Clinify
//         </h1>
//         <p className="text-gray-500 mb-10">
//           Manage appointments easily and efficiently
//         </p>

//         {/* Sign in with Google */}
//         <button
//           onClick={() => signIn("google", { callbackUrl: "/calendar" })}
//           className="flex items-center justify-center gap-3 w-full py-3 px-6 rounded-full text-lg font-medium bg-[#11A4D4] text-white shadow-lg hover:bg-[#0f92c1] hover:scale-105 transition-all duration-300"
//         >
//           <Image src={google} alt="Google Logo" className="w-6 h-6 bg-white rounded-full p-0.5" />
//           <span>Sign in with Google</span>
//         </button>

//         {/* Footer Text */}
//         <p className="text-gray-400 text-sm mt-6">
//           © 2025 Clinicify. All rights reserved.
//         </p>
//       </div>

//       {/* Animation */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.8s ease forwards;
//         }
//       `}</style>
//     </div>
//   )}
// "use client"

// import { signIn } from "next-auth/react"
// import Image from "next/image"
// import logo from "@/public/Picsart_25-11-23_21-40-53-171.png";
// import google from "@/public/google.png";
// export default function ReceptionLogin() {
//   return (
//     <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-6 overflow-hidden">
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {/* Animated grid pattern */}
//         <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>

//         {/* Large gradient orbs with modern styling */}
//         <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#11A4D4]/20 via-cyan-300/15 to-transparent rounded-full blur-3xl animate-pulse-slower"></div>
//         <div className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-gradient-to-tl from-[#11A4D4]/15 via-blue-300/10 to-transparent rounded-full blur-3xl animate-pulse-slow"></div>

//         {/* Glowing ring effects */}
//         <div className="absolute top-1/3 right-1/4 w-96 h-96 border border-[#11A4D4]/30 rounded-full animate-pulse-slow"></div>
//         <div className="absolute bottom-1/3 left-1/4 w-80 h-80 border border-cyan-400/25 rounded-full animate-pulse-slower"></div>

//         {/* Modern floating medical crosses with glow */}
//         <div className="absolute top-[15%] right-[12%] text-[#11A4D4]/50 animate-glow">
//           <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
//             <path d="M10 3h4v8h7v2h-7v8h-4v-8H3v-2h7V3z" />
//           </svg>
//         </div>
//         <div className="absolute bottom-[25%] left-[10%] text-cyan-500/40 animate-glow animation-delay-2000">
//           <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
//             <path d="M10 3h4v8h7v2h-7v8h-4v-8H3v-2h7V3z" />
//           </svg>
//         </div>

//         {/* DNA Helix inspired elements on sides */}
//         <div className="absolute left-0 top-1/4 flex flex-col gap-8">
//           <div className="w-3 h-3 rounded-full bg-[#11A4D4]/60 animate-helix"></div>
//           <div className="w-3 h-3 rounded-full bg-cyan-500/50 animate-helix-reverse"></div>
//           <div className="w-3 h-3 rounded-full bg-[#11A4D4]/60 animate-helix animation-delay-2000"></div>
//           <div className="w-3 h-3 rounded-full bg-cyan-500/50 animate-helix-reverse animation-delay-2000"></div>
//         </div>

//         <div className="absolute right-0 top-1/3 flex flex-col gap-8">
//           <div className="w-3 h-3 rounded-full bg-[#11A4D4]/60 animate-helix-reverse"></div>
//           <div className="w-3 h-3 rounded-full bg-cyan-500/50 animate-helix"></div>
//           <div className="w-3 h-3 rounded-full bg-[#11A4D4]/60 animate-helix-reverse animation-delay-2000"></div>
//           <div className="w-3 h-3 rounded-full bg-cyan-500/50 animate-helix animation-delay-2000"></div>
//         </div>

//         {/* Floating particles */}
//         {[...Array(30)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-1 h-1 bg-[#11A4D4]/70 rounded-full animate-particle"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${100 + Math.random() * 10}%`,
//               animationDelay: `${Math.random() * 10}s`,
//               animationDuration: `${15 + Math.random() * 10}s`,
//             }}
//           />
//         ))}

//         {/* Wave effect at bottom */}
//         <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#11A4D4]/15 to-transparent animate-wave"></div>
//       </div>
//       {/* </CHANGE> */}

//       <div className="relative z-10 w-full max-w-md">
//         {/* Outer glow container */}
//         <div className="absolute -inset-1 bg-gradient-to-r from-[#11A4D4]/30 via-cyan-400/30 to-[#11A4D4]/30 rounded-3xl blur-xl opacity-60 animate-pulse-slow"></div>

//         {/* Main card */}
//         <div className="relative bg-white/70 backdrop-blur-2xl border border-[#11A4D4]/30 rounded-3xl shadow-2xl p-10 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-6 duration-1000">
//           {/* Logo section with modern glow effect */}

//           <div className="mb-8 animate-in fade-in zoom-in-95 duration-700 delay-150">
//             <div className="relative inline-block">
//               {/* Animated glow rings behind logo */}
//               <div className="absolute -inset-4 rounded-full blur-2xl animate-pulse-slower"></div>
//               <div className="absolute -inset-2 rounded-full blur-lg animate-pulse-slow"></div>

//               <div className="relative w-24 h-24 rounded-2xl border flex items-center justify-center shadow-xl">
//                 <Image
//                   src={logo}
//                   alt="Clinic Logo"
//                   width={96}
//                   height={96}
//                   className="w-20 h-20 object-contain rounded-xl"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Welcome text with gradient and modern typography */}
//           <div className="mb-10 space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
//             <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-[#11A4D4] to-slate-800 bg-clip-text text-transparent tracking-tight">
//               Welcome to Clinify
//             </h1>
//             <p className="text-base text-slate-600 leading-relaxed max-w-xs mx-auto">
// Manage appointments easily and efficiently
//             </p>
//           </div>
//           {/* </CHANGE> */}

//           {/* Modern Google Sign-in button with shine effect */}
//           <button
//             onClick={() => signIn("google", { callbackUrl: "/calendar" })}
//             className="group relative flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl text-base font-semibold bg-gradient-to-r from-[#11A4D4] to-cyan-500 text-white shadow-lg shadow-[#11A4D4]/30 hover:shadow-2xl hover:shadow-[#11A4D4]/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 overflow-hidden"
//           >
//             {/* Animated shine effect */}
//             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>

//             {/* Moving gradient overlay on hover */}
//             <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/20 to-cyan-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//             <div className="relative w-6 h-6 bg-white rounded-lg flex items-center justify-center p-1 shadow-md group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300">
//               <Image
//               src={google}
//                 alt="Google"
//                 width={24}
//                 height={24}
//                 className="w-full h-full object-contain"
//               />
//             </div>
//             <span className="relative">Sign in with Google</span>
//           </button>

         
//         </div>
//       </div>
//     </div>
//   )
// }
"use client";

import { signIn } from "next-auth/react";
import Image from "next/image";
import logo from "@/public/Picsart_25-11-23_21-40-53-171.png";
import google from "@/public/google.png";

export default function ReceptionLogin() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#11A4D420] to-white p-4 overflow-hidden">
      
  <div className="relative w-full max-w-md bg-white/70 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center text-center animate-card
                       shadow-[0_8px_30px_rgba(17,164,212,0.5)]">        
        <Image
          src={logo}
          alt="Clinic Logo"
          className="w-28 mb-6 animate-float"
          priority
        />

        <h1 className="text-4xl font-bold text-[#11A4D4] mb-2">
          Welcome to Clinify
        </h1>
        <p className="text-gray-500 mb-10">
          Manage appointments easily and efficiently
        </p>

        <button
          type="button"
     onClick={() => {
  window.location.href =
    "http://127.0.0.1:8000/auth/google/login";
}}
          className="flex items-center justify-center gap-3 w-full py-3 px-6 rounded-full text-lg font-medium 
          bg-[#11A4D4] text-white shadow-lg 
          hover:bg-[#0f92c1] hover:scale-105 hover:shadow-xl 
          active:scale-95 transition-all duration-300"
        >
          <Image
            src={google}
            alt="Google Logo"
            className="w-6 h-6 bg-white rounded-full p-0.5"
          />
          <span>Sign in with Google</span>
        </button>

     
      </div>
    </div>
  );
}

8000