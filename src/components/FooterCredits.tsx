const credits = [
  { label: "Engenheiro de software", username: "cristiano.ramos3" },
  { label: "Artes visuais:", username: "nanatsfr" },
];

export default function FooterCredits() {
  return (
    <div className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs">
      {credits.map(({ label, username }) => (
        <div key={username} className="flex flex-wrap items-center justify-center gap-x-1">
          {label}
          <a
            href={`https://www.instagram.com/${username}/`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`@${username} no Instagram (abre em nova aba)`}
            className="inline-flex min-h-6 items-center border-b border-current font-semibold hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            @{username}
          </a>
        </div>
      ))}
    </div>
  );
}
