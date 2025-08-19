import axios from "axios";
import * as cheerio from "cheerio";

export interface NewsItem {
    title: string;
    link: string;
    date: string;
    snippet: string;
}

const getArticles = ($: cheerio.Root): cheerio.Element[] => $("article[class*='herald-lay']").toArray();

const extractTitle = ($: cheerio.Root, article: cheerio.Element): string =>
    $(article).find("h2.entry-title a, .entry-title a").text().trim();

const extractLink = ($: cheerio.Root, article: cheerio.Element): string =>
    $(article).find("h2.entry-title a, .entry-title a").attr("href") || "";

const extractDate = ($: cheerio.Root, article: cheerio.Element): string =>
    $(article).find(".herald-date .updated, .meta-item.herald-date .updated").text().trim();

const extractSnippet = ($: cheerio.Root, article: cheerio.Element): string =>
    $(article).find(".entry-content p").first().text().trim();

const isAIContent = ($: cheerio.Root, article: cheerio.Element): boolean => {
    const metaCategory = $(article).find(".meta-category").text().toLowerCase();
    return metaCategory.includes("artificial intelligence");
};

export async function getNewsByScraping(): Promise<NewsItem[]> {
    try {
        const response = await axios.get("https://news.crunchbase.com/sections/startups/", {
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            },
        });

        const $ = cheerio.load(response.data);
        const newsItems: NewsItem[] = [];

        const articles = getArticles($);

        for (const article of articles.slice(0, 10)) {
            const title = extractTitle($, article);
            const link = extractLink($, article);
            const date = extractDate($, article);
            const snippet = extractSnippet($, article);

            if (isAIContent($, article)) {
                newsItems.push({
                    title,
                    link: link.startsWith("http") ? link : `https://news.crunchbase.com${link}`,
                    date,
                    snippet,
                });
            }
        }

        return newsItems;
    } catch (error: any) {
        console.error("Scraping failed:", error.message);
        return [];
    }
}
