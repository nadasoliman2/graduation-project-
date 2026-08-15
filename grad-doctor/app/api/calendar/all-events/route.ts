import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getServerSession(authOptions);
  console.log({session});
  if (!session?.user?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const res = await fetch(`https://smart-clinic-system-production-a856.up.railway.app/doctor/appointments`, {
    headers: {
      Authorization: `Bearer ${session?.user?.accessToken}`,
    },
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Failed to fetch appointments" }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}