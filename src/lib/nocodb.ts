const BASE_URL = import.meta.env.NOCODB_BASE_URL;
const TOKEN = import.meta.env.NOCODB_TOKEN;

export async function getTable(tableId: string, query = '') {
  const url = `${BASE_URL}/api/v2/tables/${tableId}/records${query}`;

  const res = await fetch(url, {
    headers: {
      'xc-token': TOKEN,
      'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error);
  }

  return res.json();
}
