import React from "react";

const UserCard = ({ user }) => {
  return (
    <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl shadow-md text-white text-center">
      <img
        src={`http://localhost:7777${user.image}`}
        alt=""
        className="w-24 h-24 mx-auto rounded-full object-cover border border-white mb-3"
      />
      <h2 className="text-lg font-bold">
        {user.firstName} {user.lastName}
      </h2>
      <p className="text-sm">{user.emailId}</p>
      {user.age && <p className="text-sm">Age: {user.age}</p>}
      {user.gender && (
        <p className="text-sm capitalize">Gender: {user.gender}</p>
      )}
    </div>
  );
};

export default UserCard;
