# expense_analyser

1. What did you predict for Warmup.js, and what did it print? Explain the first line and the error from Part B.

Ans: a is defined Undefined as var get hoisted with undefined .
Error or log(b) was Referencial Error as let didnt define any value to b

2.Why did Loop finished print before Async read finished? Who did the reading while your loop was running?

The File read was async; as in it was independent work done in background. Libuv did the reading, while reading was finished the libuv queued the callback.

3. How does tracker remember spent after createBudgetTracker has returned?

Spend was remembered because it was stored in the instance will calling the function. On calling the tracker function, it only executed the createBudgetTracker - return function, which is to update the existing spend over the tracker. So on each tracker() call the spend got updated over the last updated value.

4. What does the ^ in front of the lodash version in package.json mean, and why is package-lock.json created?

The ^ means npm may install lodash 4.18.1 or any newer 4.x release, but not 5.0.0. package-lock.json is created to record the exact versions that were installed, so later installs use the same dependency tree.