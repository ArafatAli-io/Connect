"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import {
  AtSign,
  Grid3X3,
  Bookmark,
  Settings,
  Clapperboard,
  Tags,
  MessageCircle,
  Heart,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import useGetUserProfile from "../../hooks/useGetUserProfile";

const Profile = () => {
  const params = useParams();
  const userId = params?.profileId;

  const { loading, error } = useGetUserProfile(userId);

  const { user, userProfile } = useSelector((store) => store.auth);

  const [actionTab, setActionTab] = useState("posts");

  const isLoggedInUserProfile =
    user && userProfile ? user._id === userProfile._id : false;

  const handlerTabChange = (tab) => {
    setActionTab(tab);
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <p className="text-gray-500 animate-pulse">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <p className="text-gray-500">Profile not found.</p>
      </div>
    );
  }

  const posts = userProfile.posts || [];
  const followers = userProfile.followers || [];
  const following = userProfile.following || [];
  const savedPosts = userProfile?.bookmarks || [];

  return (
    // Main profile area: uses only the space beside LeftNavbar
    <main className="w-full min-h-screen flex justify-center px-4 sm:px-8 py-10">
      <div className="w-full max-w-4xl ">
        {/* PROFILE HEADER */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-8 sm:gap-12 mb-12">
          {/* PROFILE IMAGE */}
          <div className="flex justify-center items-start">
            <Avatar className="h-32 w-32 sm:h-40 sm:w-40">
              <AvatarImage
                src={userProfile.profilePicture || undefined}
                alt="Profile picture"
                className="object-cover"
              />

              <AvatarFallback className="text-3xl">
                {userProfile.username?.slice(0, 2).toUpperCase() || "CN"}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* PROFILE DETAILS */}
          <div className="flex flex-col gap-6">
            {/* USERNAME AND BUTTONS */}
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-semibold">{userProfile.username}</h1>

              {isLoggedInUserProfile ? (
                <>
                  <Button variant="secondary" size="sm">
                    Edit profile
                  </Button>

                  <Button variant="secondary" size="sm">
                    View archive
                  </Button>

                  <Button variant="secondary" size="icon">
                    <Settings size={18} />
                  </Button>
                </>
              ) : (
                <>
                  <Button size="sm" className="bg-[#0095F6] hover:bg-[#1877F2]">
                    Follow
                  </Button>

                  <Button variant="secondary" size="sm">
                    Message
                  </Button>
                </>
              )}
            </div>

            {/* STATISTICS */}
            <div className="flex flex-wrap gap-6 text-sm sm:text-base">
              <p>
                <strong>{posts.length}</strong> posts
              </p>

              <p>
                <strong>{followers.length}</strong> followers
              </p>

              <p>
                <strong>{following.length}</strong> following
              </p>
            </div>

            {/* BIO */}
            <div className="flex flex-col gap-2">
              <h2 className="font-semibold">
                {userProfile.fullName || userProfile.username}
              </h2>

              <p className="text-sm whitespace-pre-wrap">
                {userProfile.bio || "No bio added yet."}
              </p>

              <Badge variant="secondary" className="w-fit gap-1">
                <AtSign size={14} />
                {userProfile.username}
              </Badge>
            </div>
          </div>
        </div>

        {/* PROFILE TABS */}
        <div className="border-t border-gray-200">
          <div className="flex justify-center gap-12 text-xs">
            <button
              onClick={() => handlerTabChange("posts")}
              className={`flex items-center gap-2 cursor-pointer py-4 border-t-2 ${
                actionTab === "posts"
                  ? "border-black text-black"
                  : "border-transparent text-gray-500"
              }`}
            >
              <Grid3X3 size={14} />
              POSTS
            </button>

            <button
              onClick={() => handlerTabChange("reels")}
              className={`flex items-center gap-2 cursor-pointer py-4 border-t-2 ${
                actionTab === "reels"
                  ? "border-black text-black"
                  : "border-transparent text-gray-500"
              }`}
            >
              <Clapperboard size={14} />
              REELS
            </button>

            <button
              onClick={() => handlerTabChange("tags")}
              className={`flex items-center gap-2 cursor-pointer py-4 border-t-2 ${
                actionTab === "tags"
                  ? "border-black text-black"
                  : "border-transparent text-gray-500"
              }`}
            >
              <Tags size={14} />
              TAGS
            </button>

            {isLoggedInUserProfile && (
              <button
                onClick={() => handlerTabChange("saved")}
                className={`flex items-center gap-2 cursor-pointer py-4 border-t-2 ${
                  actionTab === "saved"
                    ? "border-black text-black"
                    : "border-transparent text-gray-500"
                }`}
              >
                <Bookmark size={14} />
                SAVED
              </button>
            )}
          </div>
        </div>

        {/* SAVED POSTS */}
        {actionTab === "saved" && isLoggedInUserProfile && (
          <div className="grid grid-cols-3 gap-1">
            {savedPosts.length > 0 ? (
              savedPosts.map((post) => (
                <div
                  key={post._id}
                  className="aspect-square overflow-hidden cursor-pointer"
                >
                  <img
                    src={post.image}
                    alt="Saved post"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-3 flex flex-col items-center justify-center py-20">
                <Bookmark size={35} strokeWidth={1.5} />

                <h2 className="text-xl font-semibold mt-4">No Saved Posts</h2>

                <p className="text-sm text-gray-500 mt-2">
                  Posts you save will appear here.
                </p>
              </div>
            )}
          </div>
        )}

        

{/* POSTS GRID */}
{actionTab === "posts" && (
  <div className="mx-4 grid grid-cols-3 gap-1 sm:gap-4">
    {posts.length > 0 ? (
      posts.map((post, index) => (
        <div
          key={post._id || index}
          className="group relative aspect-square bg-gray-100 overflow-hidden cursor-pointer"
        >
          {/* POST IMAGE */}
          {post.image || post.postImage ? (
            <img
              src={post.image || post.postImage}
              alt="User post"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-xs">
              No image
            </div>
          )}

          {/* HOVER OVERLAY */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="flex items-center gap-6 text-white">

              {/* LIKES */}
<div className="flex items-center gap-2 bg-gray-700/80 px-3 py-2 rounded-full">
  <Heart size={20} fill="white" stroke="white" />
  <span className="font-semibold text-white text-sm">
    {post.likes?.length ?? post.likesCount ?? 0}
  </span>
</div>

{/* COMMENTS */}
<div className="flex items-center gap-2 bg-gray-700/80 px-3 py-2 rounded-full">
  <MessageCircle size={20} fill="white" stroke="white" />
  <span className="font-semibold text-white text-sm">
    {post.comments?.length ?? post.commentsCount ?? 0}
  </span>
</div>
            </div>
          </div>
        </div>
      ))
    ) : (
      <div className="col-span-3 flex flex-col items-center py-16 gap-3">
        <Grid3X3 size={32} />
        <h2 className="text-xl font-semibold">No Posts Yet</h2>
      </div>
    )}
  </div>
)}



        {/* REELS GRID */}
        {actionTab === "reels" && (
          <div className="mx-4 grid grid-cols-3 gap-1 sm:gap-4">
            <div className="col-span-3 flex flex-col items-center py-16 gap-3">
              <Clapperboard size={32} />
              <h2 className="text-xl font-semibold">No Reels Yet</h2>
            </div>
          </div>
        )}

        {/* TAGGED POSTS */}
        {actionTab === "tags" && (
          <div className="mx-4 grid grid-cols-3 gap-1 sm:gap-4">
            <div className="col-span-3 flex flex-col items-center py-16 gap-3">
              <Tags size={32} />
              <h2 className="text-xl font-semibold">No Tagged Posts Yet</h2>
            </div>
          </div>
        )}

        {/* SAVED POSTS */}
        {actionTab === "saved" && isLoggedInUserProfile && (
          <div className="mx-4 grid grid-cols-3 gap-1 sm:gap-4">
            {savedPosts.length > 0 ? (
              savedPosts.map((post, index) => (
                <div
                  key={post._id || index}
                  className="aspect-square bg-gray-100 overflow-hidden cursor-pointer"
                >
                  <img
                    src={post.image || post.postImage}
                    alt="Saved post"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-3 flex flex-col items-center py-16 gap-3">
                <Bookmark size={35} strokeWidth={1.5} />
                <h2 className="text-xl font-semibold">No Saved Posts</h2>
                <p className="text-sm text-gray-500">
                  Posts you save will appear here.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
};

export default Profile;
