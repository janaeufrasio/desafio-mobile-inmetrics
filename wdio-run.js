const { run } = require("@wdio/cli")

async function main() {
  await run({
    configPath: "./wdio.conf.js",
    workers: 1,
  })
}

main()
