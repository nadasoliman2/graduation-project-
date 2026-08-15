
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    return new Response(JSON.stringify({ error: "Not authenticated" }), { status: 401 });
  }

  const body = await req.json();

  const res = await fetch(
    "https://smart-clinic-system-production.up.railway.app/admin/users",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.user.accessToken}`,
      },
      body: JSON.stringify(body),
    }
  );

  const data = await res.json();

  return Response.json(data, { status: res.status });
}