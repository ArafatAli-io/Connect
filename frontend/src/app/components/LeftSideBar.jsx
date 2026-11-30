
"use client";

import { Heart, Home, MessageCircle, PlusSquare, Search, TrendingUp } from 'lucide-react'
import Image from 'next/image'
import AccountMenu from "../components/AccountMenu";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import CreatePost from './CreatePost';


const LeftSideBar = () => {

  const [open, setOpen] = useState(false);

  const router = useRouter();

  const { user } = useSelector((store) => store.auth);

  const sidebarItems = [
    { icon: <Home />, text: "Home" },
    { icon: <Search />, text: "Search" },
    { icon: <TrendingUp />, text: "Explore" },
    { icon: <MessageCircle />, text: "Messages" },
    { icon: <Heart />, text: "Notification" },
    { icon: <PlusSquare />, text: "Create" },

  ]

  const handleNavigation = (text) => {
    switch (text) {
      case "Home":
        router.push("/");
        break;

      case "Search":
        router.push("/search");
        break;

      case "Explore":
        router.push("/explore");
        break;

      case "Messages":
        router.push("/chat");
        break;

      case "Notification":
        router.push("/notification");
        break;

      case "Profile":
        if (user?._id) {
          router.push(`/profile/${user._id}`);
        }
        break;

      case "Create":
        setOpen(true);
        break;

      default:
        break;
    }
  };

  return (
    <div className='px-4 border w-[20%] h-[95vh] m-4 rounded-xl fixed'>
      <div className='flex flex-col items-center'>
        <h1>
          <Image className='w-60 h-35 mx-auto' src="/logo.png" alt="Logo" width={100} height={100} />
          <hr />
        </h1>

        <div>
          {
            sidebarItems.map((item, index) => {
              return (
                <div
                  onClick={() => handleNavigation(item.text)}
                  key={index}
                  className='flex items-center gap-2 hover:bg-gray-100 cursor-pointer rounded-lg p-3 my-3'
                >
                  {item.icon}
                  <span>{item.text}</span>
                </div>
              )
            })
          }

          <AccountMenu />
        </div>
      </div>

      <CreatePost open={open} setOpen={setOpen} />

    </div>
  )
}

export default LeftSideBar;
