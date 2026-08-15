import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { appointment_id } = await req.json();

  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/admin/appointments/${appointment_id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${session?.user?.accessToken}`,
    },
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    return NextResponse.json({ error: data.detail || "Delete failed" }, { status: res.status });
  }

  return NextResponse.json({ success: true });
}