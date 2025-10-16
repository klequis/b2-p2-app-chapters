function fakeFetch(url, options = {}) {
  // Simulate network latency (optional)
  const simulateDelay = ms => new Promise(res => setTimeout(res, ms));

  // Define your mock API responses here
  const routes = {
    "/api/data": {
      status: 200,
      json: () => Promise.resolve({ message: "Fake API response!", items: [1, 2, 3] }),
      text: () => Promise.resolve(JSON.stringify({ message: "Fake API response!", items: [1, 2, 3] })),
      ok: true,
    },
    "/api/user": {
      status: 200,
      json: () => Promise.resolve({ user: "John Doe", id: 123 }),
      text: () => Promise.resolve(JSON.stringify({ user: "John Doe", id: 123 })),
      ok: true,
    },
    // Add more endpoints as needed
  };

  // Return fake response or error
  return simulateDelay(100).then(() => {
    if (routes[url]) {
      return routes[url];
    } else {
      return {
        status: 404,
        json: () => Promise.resolve({ error: "Not found" }),
        text: () => Promise.resolve(JSON.stringify({ error: "Not found" })),
        ok: false,
      };
    }
  });
}

// Example usage:
fakeFetch('/api/data')
  .then(res => res.json())
  .then(data => console.log(data)); // { message: "...", items: [...] }