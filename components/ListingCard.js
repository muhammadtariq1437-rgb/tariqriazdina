// A search-listing card built from a site's live <title> and meta
// description. It shows how the page describes itself to search engines;
// it is not a capture of a live result and claims no position.
export default function ListingCard({ r }) {
  if (!r?.listing || !r.url) return null;
  const domain = r.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const short = r.client.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <figure className="listing">
      <figcaption className="listing-cap">The site’s live title and meta description</figcaption>
      <div className="listing-card">
        <span className="fav" aria-hidden="true">{short}</span>
        <div>
          <p className="listing-site">{r.client} · <span className="listing-d">{domain}</span></p>
          <a href={r.url} className="listing-t" target="_blank" rel="noopener noreferrer">
            {r.listing.title}<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p className="listing-s">{r.listing.description}</p>
        </div>
      </div>
    </figure>
  );
}
