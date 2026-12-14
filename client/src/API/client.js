
const API_URL =
  import.meta.env.VITE_API_URL || "";

// Shared fetch helper
async function request(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    // Handle responses without a body
    const text = await response.text();

    let data = null;

    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("The server returned an invalid response.");
      }
    }

    if (!response.ok) {
      throw new Error(
        data?.error ||
        data?.message ||
        `Request failed with status ${response.status}`
      );
    }

    return data;
  } catch (error) {
    if (error instanceof TypeError) {
  throw new Error(
    "Unable to connect to the server. Please try again.",
    { cause: error }
  );
}

    throw error;
  }
}

// GET: Retrieve all posts
export function getPosts(filters = {}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, value);
    }
  });

  const query = params.toString();

  return request(`/api/posts${query ? `?${query}` : ""}`);
}

// GET: Retrieve one post
export function getPost(id) {
  return request(`/api/posts/${id}`);
}

// POST: Create a post
export function createPost(postData) {
  return request("/api/posts", {
    method: "POST",
    body: JSON.stringify(postData),
  });
}

// PUT: Update a post
export function updatePost(id, postData) {
  return request(`/api/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify(postData),
  });
}

// DELETE: Delete a post
export function deletePost(id) {
  return request(`/api/posts/${id}`, {
    method: "DELETE",
  });
}

// GET: Retrieve all categories
export function getCategories() {
  return request("/api/categories");
}
