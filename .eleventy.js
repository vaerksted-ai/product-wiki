module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "public": "/" });
  eleventyConfig.addPassthroughCopy("_headers");
  eleventyConfig.addPassthroughCopy("_redirects");

  eleventyConfig.addCollection("chapters", (collectionApi) =>
    collectionApi
      .getFilteredByTag("chapter")
      .sort((a, b) => (a.data.order || 0) - (b.data.order || 0))
  );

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
