import Engraving from "./engraving";
import { description, directions, name, legalName, origin, phone } from "./site";
import Sign from "./sign";

const shop = {
  "@context": "https://schema.org", "@type": "GroceryStore",
  name, legalName, alternateName: "Bambra Deli", telephone: phone, taxID: "13704796252",
  url: origin ?? undefined, description,
  address: { "@type": "PostalAddress", streetAddress: "241 Bambra Road",
    addressLocality: "Caulfield South", addressRegion: "VIC", postalCode: "3162", addressCountry: "AU" },
};

function Icon({ pin = false }: { pin?: boolean }) {
  return <svg role="img" aria-label={pin ? "Map pin" : "Telephone"} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {pin ? <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></> :
      <path d="M4 3h4l2 5-3 2a16 16 0 0 0 7 7l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 2 5q0-2 2-2Z"/>}
  </svg>;
}

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(shop).replace(/</g, "\\u003c") }}/>
    <main>
      <Engraving side="bread" alt="Gold engraving of sourdough, baguettes and wheat"/>
      <Engraving side="cheese" alt="Gold engraving of cheese, tomatoes and olive branches"/>
      <Sign/>
      <section aria-labelledby="announcement">
        <h1 id="announcement">Looking for <em>Bambra Deli?</em>{" "}
          <small className="kicker">Under new management</small>{" "}
          <span>We're now <strong>Fresh &amp; Familiar DELI</strong></span>
        </h1>
        <p className="copy">{description}</p>
        <div className="actions">
          <a href={directions}><Icon pin/>Get directions</a>
          <a href={"tel:" + phone}><Icon/>Call the deli</a>
        </div>
        <address><a href={directions}>241 Bambra Road, Caulfield South VIC 3162</a>{" "}<a href={"tel:" + phone}>(03) 9532 8218</a></address>
      </section>
      <p className="soon">Our new website is coming soon</p>
    </main>
    <footer>{legalName} <span>ABN 13 704 796 252</span></footer>
  </>;
}
