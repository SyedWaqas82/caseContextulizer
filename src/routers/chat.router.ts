import { Router } from "express";
import { contextualizeService } from "../services/contextualize.service";

const chatrouter = Router();

chatrouter.get("/test", (_req, res) => {
	res.json({ message: "Chat route is working!" });
});

chatrouter.post("/contextualize", async (req, res): Promise<void> => {
	try {
		// Safely access req.body with fallback to empty object
		console.log("Request body:", req.body);
		const { dealId } = req.body;
		const result = await contextualizeService.contextualize(String(dealId));

		res.json({ result });
	} catch (error) {
		console.error("Error in contextualize route:", error);
		res.status(500).json({ error: "Internal server error" });
	}
});

export default chatrouter;
