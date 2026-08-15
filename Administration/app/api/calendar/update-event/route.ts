import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  // body: { appointment_id, time, status, notes }
  const { appointment_id, ...updateData } = body;

  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/appointments/${appointment_id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session?.user?.accessToken}`,
    },
    body: JSON.stringify(updateData),
  });

  const data = await res.json();
  if (!res.ok) {
    return NextResponse.json({ error: data.detail || "Update failed" }, { status: res.status });
  }

  return NextResponse.json(data);
}