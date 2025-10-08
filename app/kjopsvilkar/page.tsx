import Link from "next/link";
import React from "react";

const b = "text-black";
const link = "underline text-primary";
const h1 = "uppercase font-light mb-1";
const d = "font-light";
const h2 = "font-light uppercase";
const h3 = "font-light";

const website = "www.makestyle.no";
const company = "Makestyle";
const companyname = "Salongpartner AS";
const email = "post@makestyle.no";
const organisationnumber = "915273513";
const telephone = "99045455";
const address = "Sagmyra 23 - 4624 Kristiansand";
const shipping = "Bring";
const shippingdays = "2–5";

export default function TermsAndConditionspage() {
  return (
    <div className="w-full bg-white py-10 md:py-20">
      <div className="w-full mx-auto container2 px-4">
        <h1 className={h1}>Kjøpsvilkår for {company}</h1>
        <p className={d}>Sist oppdatert 01. April 2025</p>
        <br />
        <p className={b}>
          Disse vilkårene gjelder for alle kjøp gjort i {company} sin
          nettbutikk. {website}
        </p>
        <br />
        <h3 className={h3}>1. Selger</h3>
        <p>{companyname}</p>
        <p>Org.nr: {organisationnumber}</p>
        <p>E-post: {email}</p>
        <p>Telefon: {telephone}</p>
        <p>Adresse: {address}</p>
        <br />
        <h3 className={h3}>2. Bestilling og bekreftelse</h3>
        <p>
          Når du legger inn en bestilling, mottar du en automatisk
          ordrebekreftelse på e-post. Dette er en bekreftelse på at bestillingen
          er registrert. Når varen er pakket og sendt, mottar du en ny e-post
          med forsendelsesinformasjon.
        </p>
        <br />
        <h3 className={h3}>3. Priser og betaling</h3>
        <p>
          Alle priser er oppgitt i norske kroner og inkluderer merverdiavgift.
          Eventuelle fraktkostnader vises før du bekrefter kjøpet.
        </p>
        <br />
        <p>Vi tilbyr betaling gjennom:</p>
        <ul className="list-disc list-inside">
          <li>Vipps</li>
          <li>Klarna</li>
          <li>Kortbetaling (Visa/Mastercard m.m.) igjennom Klarna</li>
          {/*
          <li>
Faktura
          </li>
          */}
        </ul>
        <p>Betaling trekkes når varen sendes, med mindre annet er avtalt.</p>
        <br />
        <h3 className={h3}>4. Levering</h3>
        <p>
          Normal leveringstid er {shippingdays} virkedager. Varene sendes med{" "}
          {shipping}. Du vil motta sporingsinformasjon når bestillingen sendes.
          <br />
          Dersom en vare er utsolgt eller forsinket, vil du få beskjed så raskt
          som mulig.
        </p>
        <br />
        <h3 className={h3}>5. Angrerett og retur</h3>
        <p>
          Du har 14 dagers angrerett etter angrerettloven. Angrefristen gjelder
          fra den dagen du mottar varen. For å benytte angreretten må du gi oss
          beskjed innen fristen, for eksempel via e-post.
          <br />
          Varer som returneres må være i original stand og emballasje. Kjøper
          betaler returfrakt med mindre annet er avtalt.
        </p>
        <br />
        <p>Angreretten gjelder ikke for:</p>
        <ul className="list-disc list-inside">
          <li>Hygieneprodukter som er åpnet</li>
          <li>Spesialtilpassede varer</li>
        </ul>
        <br />
        <h3 className={h3}>6. Reklamasjon</h3>
        <p>
          Dersom det er feil eller mangler ved en vare, har du rett til å
          reklamere innen to år (eller fem år hvis varen er ment å vare
          vesentlig lenger). Ta kontakt med oss så snart som mulig hvis du
          oppdager en feil. Vi følger forbrukerkjøpsloven.
        </p>
        <br />
        <h3 className={h3}>7. Uavhentede pakker</h3>
        <p>
          Pakker som ikke hentes innen fristen, og som returneres til oss, kan
          bli belastet med et gebyr for å dekke frakt og håndtering.
        </p>
        <br />
        <h3 className={h3}>8. Personvern</h3>
        <p>
          Vi behandler personopplysningene dine i henhold til gjeldende lovverk.{" "}
          <Link href="/personvern" className={link}>
            Les mer i vår personvernerklæring.
          </Link>
        </p>
        <br />
        <h3 className={h3}>9. Endring av vilkår</h3>
        <p>
          {company} forbeholder seg retten til å endre vilkårene ved behov.
          Gjeldende vilkår vises alltid på nettsiden.
        </p>
        <br />
        <h3 className={h3}>10. Kontaktinformasjon</h3>
        <p>Har du spørsmål angående kjøp eller vilkår, kontakt oss på:</p>

        <Link href={`mailto:${email}`} className="">
          E-post: {email}
        </Link>
        <br />
        <Link href={`tel:${telephone}`} className="">
          Telefon: {telephone}
        </Link>
        <br />
      </div>
    </div>
  );
}
