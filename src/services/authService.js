const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

// Fake accounts, used only when NEXT_PUBLIC_USE_MOCK=true
const MOCK_USERS = [
  { id: 1, name: "Customer Demo", email: "customer@swiftride.com", password: "123456", role: "CUSTOMER" },
  { id: 2, name: "Staff Demo", email: "staff@swiftride.com", password: "123456", role: "STAFF" },
  { id: 3, name: "Admin Demo", email: "admin@swiftride.com", password: "123456", role: "ADMIN" },
];

async function post(path, body) {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
  return data;
}

export async function loginRequest({ email, password }) {
  if (USE_MOCK) {
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password);
    if (!found) throw new Error("Invalid email or password.");
    return {
      token: "mock-token",
      user: { id: found.id, name: found.name, email: found.email, role: found.role },
    };
  }
  // Spring Boot should return: { token, user: { id, name, email, role } }
  return post("/api/auth/login", { email, password });
}

export async function registerRequest({ name, email, password }) {
  if (USE_MOCK) return { message: "ok" };
  // No role is sent: the backend always creates a CUSTOMER
  return post("/api/auth/register", { name, email, password });
}