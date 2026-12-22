import { ClientError } from "../../builtinErrors";
import type { ClientOptions, ErrorResponse } from "../../types";

export async function info(options: ClientOptions<true>) {
	const res = await fetch(`${options.baseURL.http}/me/info`, {
		headers: {
			Authorization: `Bearer ${options.token}`,
		},
	});

	if (!res.ok) throw new Error("Failed to fetch user info");

	const data = (await res.json()) as InfoResponse;

	if (!data.success) throw new ClientError(data);

	return data;
}

export type InfoResponse =
	| {
			rooms: {
				id: string;
				name: string;
				description: string;
				key: string;
				members: string[];
			}[];
			users: {
				id: string;
				username: string;
				color: string;
				offline: boolean;
			}[];
			you: {
				id: string;
				username: string;
				color: string;
				offline: boolean;
			};
			success: true;
	  }
	| ErrorResponse;
