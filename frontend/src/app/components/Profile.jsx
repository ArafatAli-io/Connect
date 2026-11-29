
import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import useGetUserProfile from '@/hooks/useGetUserProfile';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AtSign } from 'lucide-react';

const Profile = () => {
  const params = useParams();
  const userId = params.id;

  // Fetch user profile
  useGetUserProfile(userId);

  // Get user and userProfile from Redux
  const { user, userProfile } = useSelector((store) => store.auth);

  // Check whether logged-in user is viewing their own profile
  const isLoggedInUserProfile =
    user?._id === userProfile?._id;

  // Placeholder for follow functionality
  const isFollowing = false;

  return (
    <div className="flex max-w-5xl justify-center mx-auto pl-10">
      <div className="flex flex-col gap-20 p-8 w-full">

        {/* Top Profile Section */}
        <div className="grid grid-cols-2">

          {/* Left Section: Profile Avatar */}
          <section className="flex items-center justify-center">
            <Avatar className="h-32 w-32">
              <AvatarImage
                src={userProfile?.profilePicture}
                alt="profilephoto"
              />
              <AvatarFallback>
                {userProfile?.username?.slice(0, 2).toUpperCase() || 'CN'}
              </AvatarFallback>
            </Avatar>
          </section>

          {/* Right Section: User Details */}
          <section>
            <div className="flex flex-col gap-5">

              {/* Username and Buttons */}
              <div className="flex items-center gap-2 flex-wrap">

                <span className="text-lg font-semibold">
                  {userProfile?.username}
                </span>

                <div className="flex items-center gap-2 flex-wrap">

                  {isLoggedInUserProfile ? (
                    <>
                      <Button
                        variant="secondary"
                        className="hover:bg-gray-200 h-8"
                      >
                        Edit profile
                      </Button>

                      <Button
                        variant="secondary"
                        className="hover:bg-gray-200 h-8"
                      >
                        View archive
                      </Button>

                      <Button
                        variant="secondary"
                        className="hover:bg-gray-200 h-8"
                      >
                        Ad tools
                      </Button>
                    </>
                  ) : isFollowing ? (
                    <>
                      <Button
                        variant="secondary"
                        className="h-8"
                      >
                        Unfollow
                      </Button>

                      <Button
                        variant="secondary"
                        className="h-8"
                      >
                        Message
                      </Button>
                    </>
                  ) : (
                    <Button className="bg-[#0095F6] hover:bg-[#3192d2] h-8">
                      Follow
                    </Button>
                  )}

                </div>
              </div>

              {/* Posts, Followers, Following Counts */}
              <div className="flex items-center gap-4">

                <p>
                  <span className="font-semibold">
                    {userProfile?.posts?.length ?? 0}
                  </span>{' '}
                  posts
                </p>

                <p>
                  <span className="font-semibold">
                    {userProfile?.followers?.length ?? 0}
                  </span>{' '}
                  followers
                </p>

                <p>
                  <span className="font-semibold">
                    {userProfile?.following?.length ?? 0}
                  </span>{' '}
                  following
                </p>

              </div>

              {/* Bio and Username Badge */}
              <div className="flex flex-col gap-1">

                <span className="font-semibold">
                  {userProfile?.bio || 'bio here...'}
                </span>

                <Badge className="w-fit" variant="secondary">
                  <AtSign />
                  <span className="pl-1">
                    {userProfile?.username}
                  </span>
                </Badge>

                <span>Learn code with me mernstack style</span>
                <span>Turning code into fun</span>
                <span>DM for collaboration</span>

              </div>

            </div>
          </section>
        </div>

        {/* Bottom Tabs Section */}
        <div className="border-t border-t-gray-200">

          <div className="flex items-center justify-center gap-10 text-sm">

            <span className="py-3 cursor-pointer">
              POSTS
            </span>

            <span className="py-3 cursor-pointer">
              SAVED
            </span>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;
