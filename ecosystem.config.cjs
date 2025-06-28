module.exports = {
  apps: [
    {
      name: "kira-front-main",
      script: "npm",
      args: "run start",
      interpreter: "none",
      watch: true,
      env: {
        NODE_ENV: "development",
        PORT: 30001,
        REACT_APP_WEB_SITE: "https://kira.pw",
        REACT_APP_API: "https://api.kira.pw/main",
        REACT_APP_SOCKET: "wss://api.kira.pw/main",
        GENERATE_SOURCEMAP: false,
      },
      ignore_watch : ["node_modules", "logs", "public"],
    }
  ]
}