import { ClientError } from "../../builtinErrors";
import type { ClientOptions, ErrorResponse } from "../../types";

export async function publickey(
	options: ClientOptions<true>,
	publicKey: string,
	signature: string,
) {
	const res = await fetch(`${options.baseURL.http}/me/publickey`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${options.token}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			publicKey: publicKey,
			signature: signature,
		}),
	});

	if (!res.ok) throw new Error("Failed to set public key");

	const data = (await res.json()) as PublickeyResponse;

	if (!data.success) throw new ClientError(data);

	return data;
}

export type PublickeyResponse = { success: true } | ErrorResponse;
