import { pipedriveClient } from "../http_clients/pipedrive.client";
import { openAIClient } from "../http_clients/openai.client";

class ContextualizeService {
	constructor() {}

	async contextualize(dealId: string): Promise<string> {
		// Placeholder for contextualization logic

		const deal = await pipedriveClient.getDeal(dealId);
		console.log("Fetched deal for contextualization:", deal);

		const contextualizedDescription = await openAIClient.contextualizeDeal(
			deal.description
		);

		return contextualizedDescription;
	}
}

export const contextualizeService = new ContextualizeService();
