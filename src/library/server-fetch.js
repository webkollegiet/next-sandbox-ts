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
	if (!contentType.includes("application/json"))
		throw new Error("API_BODY_NOT_JSON");

	const json = await response.json();

	return json;
}