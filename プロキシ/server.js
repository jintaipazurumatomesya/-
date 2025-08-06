const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const app = express();

app.use(express.static("public"));

app.use("/proxy", createProxyMiddleware({
  target: "", // 空でもOK（動的URL対応）
  changeOrigin: true,
  router: req => {
    const url = req.url.slice(1); // /proxy/https://example.com → https://example.com
    return decodeURIComponent(url);
  },
  pathRewrite: (path, req) => {
    return ""; // パスは消す
  },
}));

app.listen(3000, () => {
  console.log("✅ Proxy server running on port 3000");
});
