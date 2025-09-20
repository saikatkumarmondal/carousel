import React, { useState } from "react";
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxios from "../../hooks/useAxios";
import { AiOutlineClose } from "react-icons/ai";

const UserDetails = () => {
  const { id } = useParams();
  const axiosInstance = useAxios();
  const [preview, setPreview] = useState(false);

  const {
    data: user,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["user", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/users/${id}`);
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center text-white">Loading...</p>;
  if (isError)
    return <p className="text-center text-red-400">Error fetching user</p>;
  if (!user) return <p className="text-center text-gray-300">No user found</p>;

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-lg text-white text-center max-w-sm w-full">
        {/* Profile Image */}
        {user.image && (
          <img
            src={`http://localhost:7777${user.image}`}
            alt={user.firstName}
            className="w-32 h-32 mx-auto rounded-full object-cover border border-white mb-4 cursor-pointer"
            onClick={() => setPreview(true)}
          />
        )}

        <h2 className="text-2xl font-bold mb-2">
          {user.firstName} {user.lastName}
        </h2>
        <p className="text-sm mb-1">{user.emailId}</p>
        {user.age && <p className="text-sm mb-1">Age: {user.age}</p>}
        {user.gender && (
          <p className="text-sm capitalize">Gender: {user.gender}</p>
        )}
        <p className="text-xs mt-2">
          Joined: {new Date(user.createdAt).toLocaleDateString()}
        </p>

        {/* Image Preview Modal */}
        {preview && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            onClick={() => setPreview(false)} // close on background click
          >
            <div
              className="relative"
              onClick={(e) => e.stopPropagation()} // prevent modal click from closing
            >
              <button
                onClick={() => setPreview(false)}
                className="absolute top-2 left-2 bg-white/20 p-2 rounded-full text-white hover:bg-white/40"
              >
                <AiOutlineClose size={20} />
              </button>
              <img
                src={`http://localhost:7777${user.image}`}
                alt={user.firstName}
                className="max-w-[90vw] max-h-[90vh] rounded-lg shadow-lg"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetails;
