
"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import {
  AtSign,
  Grid3X3,
  Bookmark,
  Settings,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import useGetUserProfile from "../../hooks/useGetUserProfile";

const Profile = () => {
  const params = useParams();
  const userId = params?.profileId;

  const { loading, error } = useGetUserProfile(userId);

  const { user, userProfile } = useSelector(
    (store) => store.auth
  );

  const isLoggedInUserProfile =
    !!user?._id &&
    !!userProfile?._id &&
    String(user._id) === String(userProfile._id);

  if (loading) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center">
        <p className="text-gray-500 animate-pulse">
          Loading profile...
        </p>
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

              <h1 className="text-xl font-semibold">
                {userProfile.username}
              </h1>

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
                  <Button
                    size="sm"
                    className="bg-[#0095F6] hover:bg-[#1877F2]"
                  >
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

          <div className="flex justify-center gap-12 text-xs font-semibold tracking-widest">

            <button className="flex items-center gap-2 border-t border-black py-4">
              <Grid3X3 size={14} />
              POSTS
            </button>

            {isLoggedInUserProfile && (
              <button className="flex items-center gap-2 py-4 text-gray-500">
                <Bookmark size={14} />
                SAVED
              </button>
            )}

          </div>
        </div>

        {/* POSTS GRID */}
        <div className=" mx-4 grid grid-cols-3 gap-1 sm:gap-4">

          {posts.length > 0 ? (
            posts.map((post, index) => (
              <div
                key={post._id || index}
                className="aspect-square bg-gray-100 overflow-hidden"
              >
                {(post.image || post.postImage) ? (
                  <img
                    src={post.image || post.postImage}
                    alt="User post"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-500 text-xs">
                    No image
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="col-span-3 flex flex-col items-center py-16 gap-3">
              <Grid3X3 size={32} />
              <h2 className="text-xl font-semibold">
                No Posts Yet
              </h2>
            </div>
          )}

        </div>

      </div>
    </main>
  );
};

export default Profile;
