"use client";

export default function ErrorBoundary({ error }: { error: Error }) {
  return (
    <div className="min-h-screen flex items-center justify-center text-red-600">
      {error.message || "Something went wrong."}
    </div>
  );
}