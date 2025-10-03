module.exports = {
    apps: [
        {
            name: "ocr-api",
            script: "bun",
            args: "run start",
            cwd: "./backend",
            watch: true,
            ignore_watch: ["node_modules", "openapi.json", "docs", "openapi", ".git", "dist", "build", "logs", "*.log"]
        }
    ]
}
