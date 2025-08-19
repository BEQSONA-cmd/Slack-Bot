import { ChatPostMessageResponse } from "@slack/web-api";
import axios from "axios";

interface NewsItem {
    title: string;
    snippet?: string;
    link: string;
    date: string;
}

interface SlackBlock {
    type: string;
    text?: {
        type: string;
        text: string;
    };
    elements?: Array<{
        type: string;
        text: string;
    }>;
}

function buildBotMessage(newsItems: NewsItem[]) {
    const blocks: SlackBlock[] = [
        {
            type: "header",
            text: {
                type: "plain_text",
                text: `🤖 AI Startup Headlines - ${new Date().toLocaleDateString()}`,
            },
        },
        {
            type: "divider",
        },
    ];

    // Add each headline as a block
    newsItems.forEach((item, index) => {
        blocks.push(
            {
                type: "section",
                text: {
                    type: "mrkdwn",
                    text: `*${index + 1}. ${item.title}*\n${item.snippet || ""}\n<${item.link}|Read more>`,
                },
            },
            {
                type: "context",
                elements: [
                    {
                        type: "mrkdwn",
                        text: `📅 ${item.date}`,
                    },
                ],
            },
            {
                type: "divider",
            }
        );
    });

    // Add summary footer
    blocks.push({
        type: "context",
        elements: [
            {
                type: "mrkdwn",
                text: `Found ${newsItems.length} AI startup headlines from Crunchbase`,
            },
        ],
    });

    return {
        text: `AI Startup Headlines - ${newsItems.length} articles found`,
        blocks: blocks,
    };
}

export async function sendToSlack(newsItems: NewsItem[], webhookUrl: string): Promise<ChatPostMessageResponse | void> {
    if (!webhookUrl) {
        console.error("❌ Webhook URL is not configured");
        return;
    }

    if (newsItems.length === 0) {
        console.log("ℹ️ No AI headlines to send to Slack");
        return;
    }

    const botMessage = buildBotMessage(newsItems);

    const response = await axios.post(webhookUrl, botMessage, {
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (response.status === 200) {
        console.log("✅ Headlines sent to Slack successfully!");
    } else {
        console.error("❌ Failed to send to Slack:", response.status);
    }
}
