import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Basic health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Serve Dynamic Robots.txt
  app.get("/robots.txt", async (req, res) => {
    try {
        // In a real app, you'd fetch this from Firestore
        // For now, serving a default or simple placeholder
        const content = "User-agent: *\nDisallow: /admin/\nSitemap: https://emplymate.com/sitemap.xml";
        res.type('text/plain');
        res.send(content);
    } catch (e) {
        res.status(500).send("Error serving robots.txt");
    }
  });

  // Serve Dynamic Sitemap.xml
  app.get("/sitemap.xml", async (req, res) => {
    try {
        let xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://emplymate.com/</loc></url></urlset>`;
        res.type('application/xml');
        res.send(xml);
    } catch (e) {
        res.status(500).send("Error serving sitemap.xml");
    }
  });

  // Example Analytics proxy route
  app.get("/api/analytics/overview", (req, res) => {
    if (!process.env.GOOGLE_ANALYTICS_PROPERTY_ID) {
      return res.status(500).json({ error: "Missing GOOGLE_ANALYTICS_PROPERTY_ID" });
    }
    // Implement actual GA4 data API call here
    res.json({
        activeUsers: 1024,
        pageViews: 5000,
        sessionDuration: "3m 2s",
        bounceRate: "42%"
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
