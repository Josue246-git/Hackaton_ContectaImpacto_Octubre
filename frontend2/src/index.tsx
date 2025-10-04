const server = Bun.serve({
  port: 3000,
  development: process.env.NODE_ENV !== "production",
  async fetch(req) {
    const url = new URL(req.url);

    // API routes
    if (url.pathname === "/api/hello") {
      if (req.method === "GET") {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      } else if (req.method === "PUT") {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      }
    }

    // Dynamic route for /api/hello/:name
    if (url.pathname.startsWith("/api/hello/")) {
      const name = url.pathname.split("/")[3];
      return Response.json({
        message: `Hello, ${name}!`,
      });
    }

    // Serve index.html for all other routes (SPA fallback)
    return new Response(await Bun.file("./src/index.html").text(), {
      headers: {
        "Content-Type": "text/html",
      },
    });
  },
});

console.log(`🚀 Server running at ${server.url}`);
