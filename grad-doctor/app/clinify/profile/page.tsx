import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ProfilePage from "./_components/ProfilePage";

async function getDoctorProfile() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) return null;

    const res = await fetch(
      "https://smart-clinic-system-production-a856.up.railway.app/doctor/profile",
      {
        headers: { Authorization: `Bearer ${session.user.accessToken}` },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function Page() {
  const profile = await getDoctorProfile();
  return <ProfilePage initialData={profile} />;
}