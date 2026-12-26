import { FacebookIcon, GoogleIcon, InstagramIcon, YouTubeIcon } from "./icons";
import { profiles } from "@/data/profiles";
import styles from "./ProfileLinks.module.css";

const LABELS = {
  en: { review: "Review on Google", instagram: "Instagram", facebook: "Facebook", youtube: "YouTube", group: "Google review and social pages" },
  bn: { review: "গুগলে রিভিউ দিন", instagram: "ইনস্টাগ্রাম", facebook: "ফেসবুক", youtube: "ইউটিউব", group: "গুগল রিভিউ ও সোশ্যাল পেজ" },
};

/** Labelled buttons: write a Google review, then the social pages that exist. */
export default function ProfileLinks({ lang = "en", tone = "light" }) {
  const t = LABELS[lang];
  const links = [
    { href: profiles.googleReview, label: t.review, Icon: GoogleIcon },
    { href: profiles.instagram, label: t.instagram, Icon: InstagramIcon },
    { href: profiles.facebook, label: t.facebook, Icon: FacebookIcon },
    { href: profiles.youtube, label: t.youtube, Icon: YouTubeIcon },
  ];

  return (
    <ul aria-label={t.group} className={`${styles.list} ${tone === "dark" ? styles.dark : ""}`}>
      {links.map(({ href, label, Icon }) =>
        href ? (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              <Icon className={styles.icon} /> {label}
            </a>
          </li>
        ) : null,
      )}
    </ul>
  );
}
