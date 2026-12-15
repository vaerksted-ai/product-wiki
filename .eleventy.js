module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "public": "/" });
  eleventyConfig.addPassthroughCopy("_headers");
  eleventyConfig.addPassthroughCopy("_redirects");

  eleventyConfig.addCollection("chapters", (collectionApi) =>
    collectionApi
      .getFilteredByTag("chapter")
      .sort((a, b) => (a.data.order || 0) - (b.data.order || 0))
  );

  // Every rendered, indexable page in reading order, for llms.txt and llms-full.txt.
  // Built from collections.all so the unnumbered bridge page is included; it is
  // deliberately outside the chapter rail.
  eleventyConfig.addCollection("sitePages", (collectionApi) => {
    // Landing first, the unnumbered bridge just before the closing page.
    const order = (item) => {
      if (item.url === "/") return -1;
      if (item.data.kind === "bridge") return 98;
      return item.data.order ?? 1000;
    };
    return collectionApi
      .getAll()
      .filter((item) => {
        const robots = item.data.robots || "index,follow";
        return (
          item.url &&
          item.url !== "/404.html" &&
          item.url !== "/sitemap.xml" &&
          !item.url.startsWith("/llms") &&
          !item.url.startsWith("/drafts/") &&
          !robots.includes("noindex")
        );
      })
      .sort((a, b) => order(a) - order(b));
  });

  eleventyConfig.addFilter("isoDate", (value) => {
    if (!value) return "";
    const d = value instanceof Date ? value : new Date(value);
    return isNaN(d) ? "" : d.toISOString().slice(0, 10);
  });

  eleventyConfig.addFilter("pad2", (n) =>
    String(n == null ? 0 : n).padStart(2, "0")
  );

  // Rendered chapter HTML -> readable plain text, used by llms-full.txt.
  eleventyConfig.addFilter("htmlToText", (html) =>
    String(html || "")
      .replace(/<h2[^>]*>/gi, "\n\n### ")
      .replace(/<h3[^>]*>/gi, "\n\n#### ")
      .replace(/<\/(p|h[1-6]|li|blockquote|tr)>/gi, "\n\n")
      .replace(/<li[^>]*>/gi, "- ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );

  return {
    dir: {
      input: "content",
      output: "_site",
      includes: "../_includes",
      layouts: "../_includes",
      data: "../_data",
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
