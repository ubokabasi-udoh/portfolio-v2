// app/layout.tsx

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <>
      <main className="w-full min-h-screen">
        {children}
      </main>
    </>
    
  );
}