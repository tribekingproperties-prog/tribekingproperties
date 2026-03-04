/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.tribekingproperties.com',
  generateRobotsTxt: true,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: 'Googlebot', allow: '/' },
    ],
    additionalSitemaps: [
      'https://www.tribekingproperties.com/sitemap.xml',
    ],
  },
  additionalPaths: async (config) => [
    await config.transform(config, '/'),
    await config.transform(config, '/about'),
    await config.transform(config, '/get-cash-offer'),
    await config.transform(config, '/faq'),
    await config.transform(config, '/contact'),
    await config.transform(config, '/privacy-policy'),
    await config.transform(config, '/terms-and-conditions'),
  ],
};
