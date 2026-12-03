const API_BASE_URL = "http://localhost:4000/api/v1";

export default async function serverFetch({ endpoint, method = "GET", body = undefined, authorization = undefined }) {

	const endpointToFetch = endpoint.startsWith("http") ? endpoint : API_BASE_URL + endpoint;

	const response = await fetch(endpointToFetch, {
		method,
		...(method === "POST" && {
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body)
		}),
		...((method === "DELETE" && authorization) && {
			headers: {
				authorization
			}
		})
	});

	if (!response.ok)
		throw new Error("API_RESPONSE_NOT_OK");

	const contentType = response.headers.get("content-type");
	if (contentType && contentType.includes("application/json"))
		return await response.json();

	if (contentType && contentType.includes("text/plain"))
		return await response.text();

	return true;
}