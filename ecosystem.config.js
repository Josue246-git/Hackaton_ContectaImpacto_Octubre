module.exports = {
    apps: [
        {
            name: "ocr-api",
            script: "bun",
            args: "run start",
            cwd: "./backend",
            interpreter: "fish",
            watch: true,
            ignore_watch: ["node_modules"]
        }
    ]
}
