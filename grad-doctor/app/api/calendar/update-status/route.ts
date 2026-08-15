import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.accessToken)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { appointment_id, status } = await req.json();

  const res = await fetch(
    `https://smart-clinic-system-production-a856.up.railway.app/doctor/appointments/${appointment_id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
      body: JSON.stringify({ status }),
    }
  );

  const data = await res.json();
  if (!res.ok)
    return NextResponse.json({ error: data.detail || "Status update failed" }, { status: res.status });

  return NextResponse.json(data);
}