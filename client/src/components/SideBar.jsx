import React, { useContext, useEffect, useState } from "react";
import assets from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AuthContext } from '../../context/authContextStore';
import { ChatContext } from "../../context/ChatContext";

const SideBar = () => {
  const { getUsers, users, setSelectedUser, selectedUser, unseenMessages, setUnseenMessages } = useContext(ChatContext);

  const { logout, onlineUsers } = useContext(AuthContext);

  const [input, setInput] = useState("");

  const navigate = useNavigate();

  const filteredUsers = input
    ? (users || []).filter((user) => user.fullName.toLowerCase().includes(input.toLowerCase()))
    : (users || []);

  useEffect(() => {
    getUsers();
  }, [onlineUsers, getUsers]);

  return (
    <div
      className={`bg-[#f0e7d8] h-full p-5 overflow-y-scroll text-[#443b32] border-r border-[#e5dac8] ${
        selectedUser ? "max-md:hidden" : ""
      }`}
    >
      {/* Top Section */}
      <div className="pb-5">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold tracking-tight text-[#443b32]">Chat With Me</span>

          <div className="relative py-2 group">
            <img
              src={assets.menu_icon}
              alt="menu"
              className="w-6 cursor-pointer brightness-0 opacity-60"
            />

            <div className="absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-[#fffaf1] border border-[#e5dac8] text-[#443b32] shadow-lg hidden group-hover:block">
              <p
                onClick={() => navigate("/profile")}
                className="cursor-pointer text-sm"
              >
                Edit Profile
              </p>

              <hr className="my-2 border-t border-[#e5dac8]" />

              <p onClick={()=> logout()} className="cursor-pointer text-sm">Logout</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-[#fffaf1] border border-[#e5dac8] rounded-full flex items-center gap-2 py-2 px-4 mt-5">
          <img src={assets.search_icon} alt="search" className="w-3 brightness-0 opacity-50" />
          <input onChange={(e)=>setInput(e.target.value)}
            type="text"
            className="bg-transparent outline-none text-[#443b32] text-xs placeholder-[#9a8d7c] flex-1"
            placeholder="Search user.."
          />
        </div>
      </div>

      {/* Users */}
      <div className="flex flex-col">
        {filteredUsers.map((user, index) => (
          <div
            key={index}
            onClick={() => {
              setSelectedUser(user);
              setUnseenMessages((prev) => ({ ...prev, [user._id]: 0 }));
            }}
            className={`relative flex items-center gap-2 p-2 pl-4 rounded cursor-pointer max-sm:text-sm ${
              selectedUser?._id === user._id
                ? "bg-[#e5d4bc]"
                : "hover:bg-[#e9dfcf]"
            }`}
          >
            <img
              src={user?.profilePic || assets.avatar_icon}
              alt="profile"
              className="w-9 aspect-square rounded-full"
            />

            <div className="flex flex-col leading-5">
              <p>{user.fullName}</p>

              {onlineUsers.includes(user._id) ? (
                <span className="text-green-400 text-xs">Online</span>
              ) : (
                <span className="text-[#8a7e6e] text-xs">Offline</span>
              )}
            </div>

            {unseenMessages[user._id] > 0 && 
              <p className="absolute top-3 right-4 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-[#a85e3b] text-white">
                {unseenMessages[user._id]}
              </p>
            }
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;