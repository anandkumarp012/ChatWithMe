import React, { useContext, useEffect, useState } from "react";
import assets from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { AuthContext } from '../../context/authContextStore';
import { ChatContext } from "../../context/ChatContext";

const SideBar = () => {
  const { getUsers, users, setSelectedUser, selectedUser, unseenMessages, setUnseenMessages } = useContext(ChatContext);

  const { authUser, logout, onlineUsers } = useContext(AuthContext);

  const [input, setInput] = useState("");
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const filteredUsers = input
    ? (users || []).filter((user) => user.fullName.toLowerCase().includes(input.toLowerCase()))
    : (users || []);

  useEffect(() => {
    getUsers();
  }, [onlineUsers, getUsers]);

  return (
    <div
      className={`bg-[var(--surface-muted)] h-full p-5 overflow-y-scroll text-[var(--text-color)] border-r border-[var(--border-color)] ${
        selectedUser ? "max-md:hidden" : ""
      }`}
    >
      {/* Top Section */}
      <div className="pb-5">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold tracking-tight text-[var(--text-color)]">Chat With Me</span>

          <div className="relative py-2">
            <button
              type="button"
              onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
              aria-label="Open profile menu"
              aria-haspopup="menu"
              aria-expanded={isProfileMenuOpen}
              className="block rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-color)]"
            >
              <img
                src={authUser?.profilePic || assets.avatar_icon}
                alt=""
                className="h-9 w-9 rounded-full object-cover"
              />
            </button>

            {isProfileMenuOpen && (
              <div
                role="menu"
                className="absolute top-full right-0 z-20 w-36 rounded-md bg-[var(--surface)] p-2 border border-[var(--border-color)] text-[var(--text-color)] shadow-lg"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    navigate("/profile");
                  }}
                  className="w-full rounded px-3 py-2 text-left text-sm hover:bg-[var(--surface-hover)]"
                >
                  Settings
                </button>

                <hr className="my-1 border-t border-[var(--border-color)]" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    logout();
                  }}
                  className="w-full rounded px-3 py-2 text-left text-sm hover:bg-[var(--surface-hover)]"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Search */}
        <div className="bg-[var(--surface)] border border-[var(--border-color)] rounded-full flex items-center gap-2 py-2 px-4 mt-5">
          <img src={assets.search_icon} alt="search" className="w-3 brightness-0 opacity-50" />
          <input onChange={(e)=>setInput(e.target.value)}
            type="text"
            className="bg-transparent outline-none text-[var(--text-color)] text-xs placeholder-[var(--text-subtle)] flex-1"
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
                ? "bg-[var(--surface-selected)]"
                : "hover:bg-[var(--surface-hover)]"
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
                <span className="text-[var(--text-muted)] text-xs">Offline</span>
              )}
            </div>

            {unseenMessages[user._id] > 0 && 
              <p className="absolute top-3 right-4 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-[var(--accent-color)] text-[var(--accent-foreground)]">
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