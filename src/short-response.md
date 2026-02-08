# Short Response Questions

## Question 1: Promise States

What are the three states of a Promise? For each state, explain what it represents and which Promise method (`.then()` or `.catch()`) is used to handle it.

The three stages of `Promises` in JavaScript are _pending_, _resolved_, and _rejected_. _Pending_ is what we call a promise that is _still executing_ it's function. When a promise is _resolved_, the promise was successful and we use `.then` to provide a _callback function_ to be executed whenever the promise was successful. Whenever a promise is _rejected_ or it fails, we use `.catch` to _catch the error_.

## Question 2: Callback Hell vs. Promise Chaining

Explain why deeply nested callbacks (callback hell) are problematic, and describe how Promise chaining with `.then()` solves this problem.

Deeply nested callbacks are problematic because they have **poor readability** and are _hard to follow_. Promise chaining not only is _much easier_ to read, with _each sequence in the promise chain following a `.then()`_, but also don't require us to use _multiple error handlers_, we can just use one `.catch()` at the end to handle any errors we might encounter.

## Question 3: Error Handling with `.catch()`

If you have a chain of three `.then()` calls followed by a single `.catch()`, and the second `.then()` throws an error, what happens? Why is this behavior useful?

In a chain of three `.then()` calls with a single `.catch`, the error _will be caught_ and it won't cause the entire program to **terminate**. The third `.then` statement wouldn't run because the code jumped straight to the `.catch` block.
