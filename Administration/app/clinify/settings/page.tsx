import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import UserManagement from "./_components/settings";

async function getUsers() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.accessToken) return [];

    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/users`, {
      headers: {
        Authorization: `Bearer ${session.user.accessToken}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) return [];

    const data = await res.json();
    return data.map((u: any) => ({
      id: String(u.id),
      name: u.email.split("@")[0],
      email: u.email,
      role: u.role,
      is_active: u.is_active,
    }));
  } catch {
    return [];
  }
}

export default async function Page() {
  const initialData = await getUsers();
  return <UserManagement initialData={initialData} />;
}