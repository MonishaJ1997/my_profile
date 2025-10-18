// pages/profile/[id].js
import React from "react";

export async function getServerSideProps(context) {
  const { id } = context.params;

  // Fetch user data dynamically at request time
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const user = await res.json();

  // If user not found
  if (!user.id) {
    return { notFound: true };
  }

  return {
    props: { user }, // Pass user data to the page
  };
}

export default function UserProfile({ user }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-blue-600 mb-4 text-center">
          {user.name}
        </h1>
        <div className="text-gray-700">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p><strong>Company:</strong> {user.company.name}</p>
          <p><strong>City:</strong> {user.address.city}</p>
        </div>
      </div>
    </div>
  );
}
