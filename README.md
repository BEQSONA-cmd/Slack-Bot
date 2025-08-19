# AI Startup News Slack Bot

A bot that scrapes AI startup news from Crunchbase and sends it to Slack daily at 9 AM.

## Prerequisites

-   Node.js (v16+)
-   npm
-   Slack webhook URL

## Installation

1. Install dependencies:

    ```bash
    npm install
    ```

2. Create `.env` file:

    ```env
    WEBHOOK_URL=https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK
    ```

3. Get Slack webhook URL:
    - Go to [Slack App settings](https://api.slack.com/apps)
    - Create new app → Incoming Webhooks → Activate
    - Create webhook for your channel
    - Copy URL to `.env` file

## Usage

Run the bot (scheduled for 9 AM daily):

```bash
npm start
```
