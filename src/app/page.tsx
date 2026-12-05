import Header from "@/components/layout/Header";

export default function HomePage() {
  return (
    <>
    <Header />
    <main>
      <h1>Welcome to My Coding Journal</h1>

      <p>
        I'm documenting my journey as a
        software developer.
      </p>

      <a href="/journal">View My Journal</a>
    </main>
    </>
  );
}