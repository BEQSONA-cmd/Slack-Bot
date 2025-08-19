import cron from "node-cron";
import dotenv from "dotenv";
dotenv.config();

import { getNewsByScraping } from "./crunchbase-news";
import { sendToSlack } from "./slack-sender";

const WEBHOOK_URL = process.env.WEBHOOK_URL || "";

async function main() {
    console.log("Fetching AI startup news from Crunchbase...");

    const newsItems = await getNewsByScraping();

    await sendToSlack(newsItems, WEBHOOK_URL);
}

main();

cron.schedule("0 9 * * *", async () => {
    await main();
});
