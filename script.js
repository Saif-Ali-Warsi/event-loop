console.log("1: Main Start");

async function asyncFunc() {
  console.log("2: Async Start");
  await Promise.resolve();
  console.log("3: Async After Await 1");
  await console.log("4: Async Inside Await 2");
  console.log("5: Async End");
}

setTimeout(() => {
  console.log("6: Timeout");
}, 0);

asyncFunc();

new Promise((resolve) => {
  console.log("7: Promise Executor");
  resolve();
}).then(() => {
  console.log("8: Promise Then");
});

console.log("9: Main End");
