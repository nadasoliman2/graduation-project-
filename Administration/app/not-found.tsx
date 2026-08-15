"use client"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="text-center">

        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#185FA5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M12 3v18"/><path d="M3 7l9 4 9-4"/>
          </svg>
        </div>

        {/* Code */}
        <h1 className="text-6xl font-medium text-[#11A4D4] leading-none mb-3">
          404
        </h1>

        <p className="text-xl font-medium text-gray-800 mb-2">
          Page not found
        </p>

        <p className="text-sm text-gray-500 max-w-sm mx-auto mb-8 leading-relaxed">
          The page you're looking for doesn't exist or may have been moved.
        </p>

      

      </div>
    </div>
  )
}