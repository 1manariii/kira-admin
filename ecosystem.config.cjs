module.exports = {
  apps: [
    {
      name: "kira-front-parther",
      script: "npm",
      args: "run start",
      interpreter: "none",
      watch: true,
      env: {
        NODE_ENV: "development",
        PORT: 30005
      },
      ignore_watch : ["node_modules", "logs", "public"],
    }
  ]
}