export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>AWS Next.js Test Project</h1>
      <p>GitHub → EC2 Deployment Test</p>
      <p>
        This is a dummy Next.js application used to test deployment on an AWS
        EC2 Ubuntu server. The app includes a simple homepage and a sample API
        route so you can verify the build, process manager, and reverse proxy
        after pushing from GitHub.
      </p>
    </main>
  );
}