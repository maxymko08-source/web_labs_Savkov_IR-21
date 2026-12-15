export default function SocialIcons() {
  return (
    <div className="social-icons" aria-label="Social media">
      <button type="button" disabled aria-label="Facebook (not connected)" title="Facebook">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 22v-9h3l.5-4H14V7c0-1 .4-2 2-2h2V1h-3c-4 0-6 2-6 6v2H6v4h3v9Z" fill="currentColor" /></svg>
      </button>
      <button type="button" disabled aria-label="Instagram (not connected)" title="Instagram">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
      </button>
      <button type="button" disabled aria-label="YouTube (not connected)" title="YouTube">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" /></svg>
      </button>
    </div>
  );
}
