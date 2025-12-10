import Openai from "openai";
import dotenv from "dotenv";

class OpenAIClient {
	openaiClient;

	constructor() {
		dotenv.config();
		this.openaiClient = new Openai({
			apiKey: process.env.OPENAI_API_KEY,
			timeout: Number(process.env.OPENAI_TIMEOUT_MS),
			maxRetries: Number(process.env.OPENAI_RETRY_COUNT) || 3,
		});
	}

	async contextualizeDeal(description: string): Promise<string> {
		// Placeholder for OpenAI contextualization logic

		const response = await this.openaiClient.chat.completions.create({
			model: "gpt-5",
			messages: [
				{
					role: "system",
					content:
						"You are a helpful assistant that contextualizes deal descriptions.",
				},
				{
					role: "user",
					content: `Contextualize the following deal description: ${description}`,
				},
			],
			temperature: Number(process.env.OPENAI_TEMPERATURE) || 1,
		});

		const result = response?.choices[0]?.message.content;

		return result || "No contextualization available.";
	}
}

export const openAIClient = new OpenAIClient();
