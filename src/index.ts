import express, { Request, Response, Application } from "express";
import chatrouter from "./routers/chat.router";

import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (_req: Request, res: Response) => {
	res.json({ message: "Welcome to Express with TypeScript!" });
});

app.get("/health", (_req: Request, res: Response) => {
	res.json({ status: "OK", timestamp: new Date().toISOString() });
});

app.use("/chat", chatrouter);

// Start server
app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
