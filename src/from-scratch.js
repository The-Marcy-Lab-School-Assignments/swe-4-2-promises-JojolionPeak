const resolvedWrapper = (value) => {
  return Promise.resolve(value);
};

const rejectedWrapper = (errorMessage) => {
  return new Promise((promise, reject) => {
    reject(Error(errorMessage));
  });
};

const handleResolvedPromise = (promise) => {
  return promise.then((result) => {
    console.log(result);
    return result.toUpperCase();
  });
};

const handleResolvedOrRejectedPromise = (promise) => {
  return promise
    .then((result) => {
      console.log(result);
      return result.toUpperCase();
    })
    .catch((err) => {
      console.error(`Your error message was: ${err.message}`);
      return null;
    });
};

const pauseForMs = (ms) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
};

module.exports = {
  resolvedWrapper,
  rejectedWrapper,
  handleResolvedPromise,
  handleResolvedOrRejectedPromise,
  pauseForMs,
};
