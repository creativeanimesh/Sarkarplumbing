const BASE = "https://www.sarkarplumbingworks.in";

const pages = [
  "",
  "/bathroom-plumbing-malda",
  "/kitchen-plumbing-malda",
  "/drainage-services-malda",
  "/commercial-plumbing-contractor-malda",
  "/emergency-plumber-malda",
  "/water-pump-installation-malda",
  "/website-credit",
];

export default function sitemap() {
  return pages.map((path) => ({ url: BASE + path }));
}
