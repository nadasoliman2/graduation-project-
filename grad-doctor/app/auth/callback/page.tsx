"use client";
import Loading from "../../_componets/Loading"
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { signIn } from "next-auth/react";

export default function Callback() {
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const token = params.get("token");

    if (!token) return;

    signIn("credentials", {
      accessToken: token,
      redirect: false,
    }).then(() => {
      router.push("/clinify/calendar");
    });
  }, []);

  return <Loading/>
}