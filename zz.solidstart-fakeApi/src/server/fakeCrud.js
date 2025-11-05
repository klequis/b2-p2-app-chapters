// In-memory "database" for users
let users = [
  { id: 1, name: "John Doe", isAdmin: true },
  { id: 2, name: "Jane Smith", isAdmin: false }
];

// Utility to simulate network delay
const simulateDelay = ms => new Promise(res => setTimeout(res, ms));

// Helper to parse URL and extract user ID
function getUserId(url) {
  const match = url.match(/^\/api\/users\/(\d+)$/);
  return match ? parseInt(match[1], 10) : null;
}

// Fake fetch function supporting CRUD for "users"
function fakeFetch(url, options = {}) {
  const { method = "GET", body } = options;
  // Handle /api/users and /api/users/:id endpoints
  if (/^\/api\/users(\/\d+)?$/.test(url)) {
    return simulateDelay(100).then(() => {
      // GET /api/users (list all)
      if (method === "GET" && url === "/api/users") {
        return {
          status: 200,
          json: () => Promise.resolve([...users]),
          text: () => Promise.resolve(JSON.stringify(users)),
          ok: true
        };
      }

      // GET /api/users/:id (single user)
      if (method === "GET" && getUserId(url) !== null) {
        const user = users.find(u => u.id === getUserId(url));
        if (user) {
          return {
            status: 200,
            json: () => Promise.resolve({ ...user }),
            text: () => Promise.resolve(JSON.stringify(user)),
            ok: true
          };
        } else {
          return {
            status: 404,
            json: () => Promise.resolve({ error: "User not found" }),
            text: () => Promise.resolve(JSON.stringify({ error: "User not found" })),
            ok: false
          };
        }
      }

      // POST /api/users (create user)
      if (method === "POST" && url === "/api/users") {
        let data = body ? JSON.parse(body) : {};
        const newUser = {
          id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
          name: data.name || "",
          isAdmin: !!data.isAdmin
        };
        users.push(newUser);
        return {
          status: 201,
          json: () => Promise.resolve({ ...newUser }),
          text: () => Promise.resolve(JSON.stringify(newUser)),
          ok: true
        };
      }

      // PUT /api/users/:id (update user)
      if ((method === "PUT" || method === "PATCH") && getUserId(url) !== null) {
        const idx = users.findIndex(u => u.id === getUserId(url));
        if (idx !== -1) {
          let data = body ? JSON.parse(body) : {};
          users[idx] = { ...users[idx], ...data };
          return {
            status: 200,
            json: () => Promise.resolve({ ...users[idx] }),
            text: () => Promise.resolve(JSON.stringify(users[idx])),
            ok: true
          };
        } else {
          return {
            status: 404,
            json: () => Promise.resolve({ error: "User not found" }),
            text: () => Promise.resolve(JSON.stringify({ error: "User not found" })),
            ok: false
          };
        }
      }

      // DELETE /api/users/:id
      if (method === "DELETE" && getUserId(url) !== null) {
        const idx = users.findIndex(u => u.id === getUserId(url));
        if (idx !== -1) {
          const [deleted] = users.splice(idx, 1);
          return {
            status: 200,
            json: () => Promise.resolve({ ...deleted }),
            text: () => Promise.resolve(JSON.stringify(deleted)),
            ok: true
          };
        } else {
          return {
            status: 404,
            json: () => Promise.resolve({ error: "User not found" }),
            text: () => Promise.resolve(JSON.stringify({ error: "User not found" })),
            ok: false
          };
        }
      }

      // If no route matched
      return {
        status: 400,
        json: () => Promise.resolve({ error: "Bad request" }),
        text: () => Promise.resolve(JSON.stringify({ error: "Bad request" })),
        ok: false
      };
    });
  }

  // Other endpoints not implemented
  return simulateDelay(100).then(() => ({
    status: 404,
    json: () => Promise.resolve({ error: "Not found" }),
    text: () => Promise.resolve(JSON.stringify({ error: "Not found" })),
    ok: false
  }));
}

// Example usage:
// List users
// fakeFetch('/api/users').then(res => res.json()).then(console.log);

// Get user 1
// fakeFetch('/api/users/1').then(res => res.json()).then(console.log);

// Create user
// fakeFetch('/api/users', { method: "POST", body: JSON.stringify({ name: "Alice", isAdmin: false }) }).then(res => res.json()).then(console.log);

// Update user
// fakeFetch('/api/users/1', { method: "PUT", body: JSON.stringify({ name: "John Changed" }) }).then(res => res.json()).then(console.log);

// Delete user
// fakeFetch('/api/users/1', { method: "DELETE" }).then(res => res.json()).then(console.log);