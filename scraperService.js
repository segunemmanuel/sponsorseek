const { chromium } = require('playwright');

/**
 * Main scraper entry point.
 */
async function scrapeJobs(companyName) {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36'
    });
    const page = await context.newPage();

    try {
        const candidateLinks = [];

        // 1. Search Discovery (Always include 'careers' for accuracy)
        try {
            const searchQuery = `${companyName} official careers jobs`;
            const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;

            await page.goto(googleUrl, { waitUntil: 'domcontentloaded' });
            await page.waitForTimeout(1500);

            const searchLinks = await page.evaluate(() => {
                const items = [];

                // Track URLs to avoid duplicates
                const seenUrls = new Set();

                // 1. Try to find actual search result containers (expanded list)
                const resultContainers = document.querySelectorAll('div.g, div.MjjYud, div.kvH9ed, .rc, .tF2Cxc, .yuRUbf, .BYM69e');

                resultContainers.forEach(container => {
                    const a = container.querySelector('a[href]');
                    const h3 = container.querySelector('h3');
                    const snippet = container.querySelector('div.VwiC3b, div.hc6Umc, span.st, .y67oNc, .IsZ6hd, .V8S79e');

                    if (a && a.href && !a.href.includes('google.com') && !seenUrls.has(a.href)) {
                        seenUrls.add(a.href);
                        items.push({
                            title: h3?.innerText || a.innerText || 'Career Portal',
                            url: a.href,
                            snippet: snippet?.innerText || 'Official careers page and recruitment portal.',
                            type: 'Official'
                        });
                    }
                });

                // 2. Fallback: Just find ANY link that has a title-like structure nearby
                if (items.length < 3) {
                    const allLinks = Array.from(document.querySelectorAll('a[href]'));
                    for (const a of allLinks) {
                        if (items.length >= 5) break;
                        if (a.href.includes('google.com') || seenUrls.has(a.href)) continue;

                        const h3 = a.querySelector('h3') || a.closest('h3') || a.parentElement?.querySelector('h3');
                        if (h3) {
                            seenUrls.add(a.href);
                            items.push({
                                title: h3.innerText,
                                url: a.href,
                                snippet: 'View job openings and career information.',
                                type: 'Official'
                            });
                        }
                    }
                }

                return items.filter(item =>
                    !item.url.includes('linkedin.com') &&
                    !item.url.includes('facebook.com') &&
                    !item.url.includes('youtube.com')
                ).slice(0, 5);
            });

            console.log(`Successfully extracted ${searchLinks.length} results.`);
            candidateLinks.push(...searchLinks);
        } catch (e) { console.error('Search failed:', e); }

        // Deduplicate and return
        const uniqueLinks = Array.from(new Map(candidateLinks.map(item => [item.url, item])).values());
        return { links: uniqueLinks };

    } catch (err) {
        console.error('Discovery error:', err);
        return { links: [] };
    } finally {
        if (browser) await browser.close();
    }
}

module.exports = { scrapeJobs };
