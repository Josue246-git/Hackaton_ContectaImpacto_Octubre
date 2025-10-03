import appModule from '../src/index';

async function generateOpenAPISpec() {
  const port = 3001; // Use a different port to avoid conflicts

  try {
    // Start the server temporarily
    const server = Bun.serve({
      fetch: appModule.fetch,
      port,
    });

    console.log(`🔧 Server started on port ${port} for OpenAPI generation...`);

    // Fetch the OpenAPI spec
    const response = await fetch(`http://localhost:${port}/openapi.json`);
    const spec = await response.json();

    // Write to file
    await Bun.write('./openapi.json', JSON.stringify(spec, null, 2));

    console.log('✅ OpenAPI spec generated successfully at ./openapi.json');

    // Stop the server
    server.stop();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error generating OpenAPI spec:', error);
    process.exit(1);
  }
}

generateOpenAPISpec();
