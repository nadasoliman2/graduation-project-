// components/Loading.tsx
"use client";

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-main border-solid mb-4"></div>
        <p className="text-gray-700 font-medium text-lg">Loading...</p>
      </div>
    </div>
  );
}
