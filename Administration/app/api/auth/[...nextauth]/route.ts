import NextAuth, { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import jwt from "jsonwebtoken";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "GoogleLogin",
      credentials: {
        accessToken: { type: "text" },
      },

      async authorize(credentials) {
        if (!credentials?.accessToken) return null;

        const decoded: any = jwt.decode(credentials.accessToken);

        if (!decoded) return null;

        return {
          id: decoded.sub,
          email: decoded.email,
          role: decoded.role,
          accessToken: credentials.accessToken,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.role = user.role;
        token.accessToken = user.accessToken;
      }
      return token;
    },

    async session({ session, token }) {
      session.user = {
        ...session.user,
        id: token.id as string,
        email: token.email as string,
        role: token.role as string,
        accessToken: token.accessToken as string,
      };

      return session;
    },
  },

  pages: {
    signIn: "/auth/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };