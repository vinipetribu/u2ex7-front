const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";
const RESOURCE_PATH = "/meios-pagamento";

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });
  } catch {
    throw new Error(
      `Não foi possível conectar ao backend em ${API_BASE_URL}. Verifique se a API está no ar e se VITE_API_BASE_URL aponta para a URL correta.`
    );
  }

  if (!response.ok) {
    let message = "Não foi possível completar a operação.";

    try {
      const data = await response.json();
      message = data.message ?? message;
    } catch {
      const text = await response.text();
      if (text) {
        message = text;
      }
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function listPaymentMethods() {
  return request(RESOURCE_PATH);
}

export function getPaymentMethodById(id) {
  return request(`${RESOURCE_PATH}/${id}`);
}

export function createPaymentMethod(payload) {
  return request(RESOURCE_PATH, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updatePaymentMethod(id, payload) {
  return request(`${RESOURCE_PATH}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export function deletePaymentMethod(id) {
  return request(`${RESOURCE_PATH}/${id}`, {
    method: "DELETE",
  });
}
