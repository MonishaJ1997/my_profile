
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">
        User Profile Page (SSR)
      </h1>
      <p className="text-lg mb-4">Select a user to view profile:</p>

      <div className="space-x-4">
        {[1, 2, 3].map((id) => (
          <Link key={id} href={`/profile/${id}`}>
            <span className="bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700">
              View User {id}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
