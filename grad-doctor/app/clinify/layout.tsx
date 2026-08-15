import Navbar from "./_components/navbar";

export default function Layouthome({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}