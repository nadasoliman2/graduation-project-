import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.accessToken) {
    return new Response(JSON.stringify({ error: "Not authenticated" }), { status: 401 });
  }

  const accessToken = session.user.accessToken;

  const calendarsRes = await fetch(
    "https://smart-clinic-system-production.up.railway.app/admin/users",
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  const data = await calendarsRes.json();

  console.log("API RESPONSE:", data);

  return new Response(JSON.stringify(data), { status: 200 });
}