interface NormalizeRequestParams {
	url: string
	method: string
	headers: Record<string, string | string[] | undefined>
	body?: unknown
}

export function normalizeRequest({
	url,
	method,
	headers,
	body,
}: NormalizeRequestParams) {
	const newUrl = new URL(url, `http://${headers.host}`)

	const newHeaders = new Headers()
	Object.entries(headers).forEach(([key, value]) => {
		if (value) newHeaders.append(key, value.toString())
	})

	const request = new Request(newUrl.toString(), {
		method: method,
		headers: newHeaders,
		body: body ? JSON.stringify(body) : undefined,
	})

	return request
}
