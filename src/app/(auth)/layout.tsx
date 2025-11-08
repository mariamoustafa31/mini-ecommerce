
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="min-h-screen  flex justify-center items-center  ">
        <main className="max-w-4xl mx-auto py-10 ">{children}</main>
      </div>
    </>
  );
}
