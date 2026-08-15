"use client"

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="text-center">

        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#A32D2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>

        <p className="text-xl font-medium text-gray-800 mb-2">
          Something went wrong
        </p>

        <p className="text-sm text-gray-500 max-w-sm mx-auto mb-4 leading-relaxed">
          An unexpected error occurred. You can try again or go back.
        </p>

        {/* Error message */}
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm text-red-700 font-mono mb-8 max-w-sm mx-auto">
          {error.message || "An unexpected error occurred."}
        </div>

        <button
          onClick={() => reset()}
          className="inline-flex items-center gap-2 bg-[#11A4D4] text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-[#0c8ab5] transition"
        >
          Try again
        </button>

      </div>
    </div>
  )
}