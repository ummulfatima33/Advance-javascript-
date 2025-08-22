/// demo_workers.js
let count = 0;

function countNumbers() {
  setInterval(() => {
    count++;
    postMessage(count);
  }, 1000); // Send a message every second
}

countNumbers();
