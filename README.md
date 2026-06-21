## What is the Event Loop?

The Event Loop is a JavaScript mechanism that continuously checks the Call Stack and task queues. When the Call Stack becomes empty, it moves queued asynchronous callbacks into the stack for execution.

### Why is it Needed?

JavaScript is single-threaded, meaning it can execute only one task at a time. The Event Loop allows JavaScript to handle asynchronous operations like:

* setTimeout()
* setInterval()
* Promises
* API Calls
* User Events

## Core Components

```text
Call Stack
    ↓
Web APIs
    ↓
Callback Queue
    ↓
Event Loop
    ↓
Call Stack
```

## Example

```js
console.log('Start');

setTimeout(() => {
  console.log('Timer');
}, 0);

console.log('End');
```

### Output

```text
Start
End
Timer
```

### Explanation

1. `console.log('Start')` executes immediately.
2. `setTimeout()` is sent to the browser's Web API.
3. `console.log('End')` executes immediately.
4. The timer callback moves to the Callback Queue.
5. The Event Loop waits for the Call Stack to become empty.
6. The callback is pushed to the Call Stack and executed.

## Key Point

Even when `setTimeout(..., 0)` is used, the callback does not execute immediately. It waits until the Call Stack is empty.

## Concepts Covered

* Call Stack
* Web APIs
* Callback Queue
* Event Loop
* setTimeout()
* Asynchronous JavaScript
