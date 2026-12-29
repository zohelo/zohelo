// The Cloudflare side of zohelo.com, as settings; the lab's program makes it so before every deploy
// (.github/workflows/deploy.yml, step "Cloudflare setup"): the Pages project and, on main, both domains and their DNS
// records. Mail records (MX, SPF, DKIM, DMARC) are never touched.
// What each name means: https://github.com/rutkala-lab/spec-engine-template/blob/main/cloudflare/README.md

export default {
  pages: { project: "zohelo", compatibilityDate: "2026-10-01" },
  zone: "zohelo.com",
  domains: ["zohelo.com", "www.zohelo.com"],
};
