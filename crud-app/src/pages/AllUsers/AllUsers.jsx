import React from "react";
import useAxios from "../../hooks/useAxios";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import UserCard from "./UserCard/UserCard";

const AllUsers = () => {
  const axiosInstance = useAxios();
  const {
    data: users = [],
    isLoading,
    isError,
  } = useQuery({
    queryFn: async () => {
      const res = await axiosInstance.get("/users");
      return res.data;
    },
    queryKey: ["users"],
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading users</div>;
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <h2 className="text-3xl font-extrabold text-white text-center mb-6">
        All Users
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <Link to={`/users/${user._id}`} key={user._id}>
            <UserCard user={user} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AllUsers;
