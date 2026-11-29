
"use client";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setUserProfile } from "@/lib/redux/authSlice";

const useGetUserProfile = (userId) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;

    const fetchUserProfile = async () => {
      setLoading(true);
      setError("");
      dispatch(setUserProfile(null));

      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/user/${userId}/profile`,
          { withCredentials: true }
        );

        if (!cancelled && res.data.success) {
          dispatch(setUserProfile(res.data.user));
        }
      } catch (err) {
        console.error("Profile error:", err);

        if (!cancelled) {
          setError(
            err.response?.data?.message || "Failed to load profile"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchUserProfile();

    return () => {
      cancelled = true;
    };
  }, [userId, dispatch]);

  return { loading, error };
};

export default useGetUserProfile;
