import axios from "axios";

export interface Deal {
	id: string;
	title: string;
	value: number;
	currency: string;
	status: string;
	description: string;
}

class PipedriveClient {
	constructor() {}

	async getDeal(dealId: string): Promise<Deal> {
		try {
			const response = await axios.get(
				`${process.env.PIPEDRIVE_BASE_URL}/deals/${dealId}`,
				{
					params: {
						api_token: process.env.PIPEDRIVE_API_KEY,
					},
					headers: {
						"Content-Type": "application/json",
					},
				}
			);

			// console.log(
			// 	"Pipedrive API response:",
			// 	response.data.data["9f6700c8417daf29766b6634eab51d22ca745854"]
			// );

			return {
				id: response.data.data.id,
				title: response.data.data.title,
				value: response.data.data.value,
				currency: response.data.data.currency,
				status: response.data.data.status,
				description:
					response.data.data["9f6700c8417daf29766b6634eab51d22ca745854"],
			};
		} catch (error) {
			console.error("Error fetching deal from Pipedrive:", error);
			throw error;
		}
	}
}

export const pipedriveClient = new PipedriveClient();
