module.exports = {
  apps: [
    {
      name: 'server',
      script: './server/index.js',
      instances: 1,
      env: {
        // NODE_ENV: 'production'
        NODE_ENV: 'development' // local db
      }
    }
  ]
}
