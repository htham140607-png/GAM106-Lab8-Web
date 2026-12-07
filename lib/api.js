const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export function getToken() {
  return localStorage.getItem("token");
}

export function getUsername() {
  return localStorage.getItem("username");
}

export function getRole() {
  return localStorage.getItem("role");
}

export function saveLogin(token, username, role) {
  localStorage.setItem("token", token);
  localStorage.setItem("username", username);
  localStorage.setItem("role", role);
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("role");
}

function apiError(status, message) {
  return Object.assign(new Error(message), { status });
}

export async function callApi(path, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${apiUrl}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw apiError(0, "Không kết nối được máy chủ API. Hãy kiểm tra BE đã chạy chưa.");
  }

  if (response.status === 204) {
    return null;
  }

  if (response.status === 403) {
    throw apiError(403, "Bạn không có quyền thực hiện thao tác này.");
  }

  const data = await response.json().catch(() => null);

  if (response.ok) {
    return data;
  }

  const validation = Object.values(data?.errors ?? {}).flat()[0];
  const fallback = response.status === 401
    ? "Phiên đăng nhập hết hạn, hãy đăng nhập lại."
    : `Lỗi ${response.status}`;

  throw apiError(response.status, data?.message || validation || fallback);
}
