const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
  app.use(
    '/api/proxy',
    createProxyMiddleware({
      target: 'https://rentalcars.free.nf',
      changeOrigin: true,
      secure: true,
      pathRewrite: {
        '^/api/proxy': '',
      },
    })
  );
};
