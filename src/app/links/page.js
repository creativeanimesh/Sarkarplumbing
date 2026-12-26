import Image from "next/image";
import Link from "next/link";
import { GoogleIcon, InstagramIcon, FacebookIcon } from "@/components/profile/icons";
import { profiles } from "@/data/profiles";
import styles from "./links.module.css";

export const metadata = {
  title: { absolute: "Sarkar Plumbing Works | Google review and social pages" },
  description: "Review Sarkar Plumbing Works on Google and find the official pages.",
  alternates: { canonical: "https://www.sarkarplumbingworks.in/links" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

const links = [
  { href: profiles.googleReview, label: "Review on Google", bn: "গুগলে রিভিউ দিন", Icon: GoogleIcon, tile: styles.google },
  { href: profiles.instagram, label: "Instagram", bn: "ইনস্টাগ্রামে ফলো করুন", Icon: InstagramIcon, tile: styles.instagram },
  { href: profiles.facebook, label: "Facebook", bn: "ফেসবুক পেজ দেখুন", Icon: FacebookIcon, tile: styles.facebook },
];

/** Opened by the QR on the printed A6 card (which encodes /links): keep this path working. */
export default function LinksPage() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <Image src="/logo.png" alt="" width={500} height={500} className={styles.logo} priority />
          <h1>Sarkar Plumbing Works</h1>
          <p>Plumbing services in Malda</p>
        </div>

        <ul className={styles.links}>
          {links.map(({ href, label, bn, Icon, tile }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <span className={`${styles.tile} ${tile}`}><Icon className={styles.icon} /></span>
                <span className={styles.text}>
                  <strong>{label}</strong>
                  <span lang="bn">{bn}</span>
                </span>
                <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8.5 7H17v8.5" />
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.small}>
          <a href="tel:+916295404001">Call</a>
          <Link href="/">Website</Link>
          <a href={profiles.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>
      </div>
    </div>
  );
}
