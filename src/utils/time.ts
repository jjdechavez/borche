export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const addJitter = (ms: number) => {
  const jitter = Math.floor(ms * (0.5 + Math.random()));
  return jitter;
};
