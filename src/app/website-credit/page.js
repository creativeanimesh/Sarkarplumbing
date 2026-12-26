import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import styles from "./credit.module.css";

export const metadata = {
  title: { absolute: "About this website | Sarkar Plumbing Works" },
  description: "This is the website of Sarkar Plumbing Works, a plumbing business in Malda, West Bengal. Who made it, what is on it and who to contact.",
  alternates: { canonical: "https://www.sarkarplumbingworks.in/website-credit" },
};

export default function WebsiteCreditPage() {
  return (
    <>
      <Navbar />
      <article className={styles.page}>
        <h1>About this website</h1>
        <p className={styles.lede}>This is the website of Sarkar Plumbing Works, a plumbing business in Malda, West Bengal. It is developed and maintained by G Way Agency.</p>

        <h2>What you will find here</h2>
        <ul>
          <li>Pages for bathroom, kitchen, drainage, commercial and emergency plumbing in Malda</li>
          <li>A page on water pump installation</li>
          <li>Photos from the team&apos;s own jobs</li>
          <li>Calling and WhatsApp buttons, and the areas the team covers</li>
        </ul>

        <h2>Questions about the content</h2>
        <p>Prices, timings and job details come from Sarkar Plumbing Works. For a plumbing problem, call <a href="tel:+916295404001">+91 62954 04001</a>.</p>

        <h2>Who made the website</h2>
        <p>
          <a href="https://www.gwayagency.com" target="_blank" rel="noopener">G Way Agency</a> is a digital marketing and web agency in Malda, West Bengal.
          You can read about <a href="https://www.gwayagency.com/marketing-agency-malda/website-design" target="_blank" rel="noopener">websites for local businesses in Malda</a>.
        </p>
        <p>If a page does not open or something looks wrong, write to <a href="mailto:info@gwayagency.com">info@gwayagency.com</a>.</p>
      </article>
      <Footer />
    </>
  );
}
