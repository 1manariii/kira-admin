module.exports = {
  apps: [
    {
      name: "kira-front-dosie",
      script: "npm",
      args: "run start",
      interpreter: "none",
      watch: true,
      env: {
        NODE_ENV: "development",
        PORT: 30001
      },
      ignore_watch : ["node_modules", "logs", "public"],
    }
  ]
}