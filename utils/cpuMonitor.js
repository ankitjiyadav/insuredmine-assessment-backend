
const os = require('node-os-utils');
const cpu = os.cpu;

function startCpuMonitor(threshold = 0.7, checkEveryMs = 5000) {
  setInterval(async () => {
    try {
      const usage = await cpu.usage(); // 0..100
      console.log('CPU usage:', usage);
      if (usage >= threshold * 100) {
        console.log('CPU threshold reached. Exiting process to allow restart.');
        process.exit(1);
      }
    } catch (err) {
      console.error('CPU monitor error', err);
    }
  }, checkEveryMs);
}
module.exports = startCpuMonitor;
