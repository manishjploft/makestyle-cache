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
const email = "post@makestyle.no";
const telephone = "99045455";

export default function Cookiespage() {
  return (
    <div className="w-full bg-white py-10 md:py-20">
      <div className="w-full mx-auto container2 px-4">
        <h1 className={h1}>Cookies-erklæring</h1>
        <p className={d}>Sist oppdatert 01. April 2025</p>
        <br />
        <p className={b}>
          For å gi deg en trygg og god handleopplevelse bruker {company}{" "}
          informasjonskapsler (cookies) på nettsiden vår. {website}
        </p>
        <br />
        <h3 className={h3}>Hva er informasjonskapsler?</h3>
        <p>
          Informasjonskapsler er små tekstfiler som lagres på enheten din når du
          besøker nettstedet vårt. De hjelper oss med å huske innstillinger,
          forbedre funksjonalitet og gjøre handleopplevelsen enklere.
        </p>
        <br />
        <h3 className={h3}>Hvorfor bruker vi cookies?</h3>
        <p>Vi bruker informasjonskapsler til følgende formål:</p>
        <ul className="list-disc list-inside">
          <li>
            <b>Nettstedsfunksjon:</b> For at handlekurv, innlogging og
            betalingsløsninger skal fungere.
          </li>
          <li>
            <b>Analyse og statistikk:</b> For å forstå hvordan nettsiden brukes
            og forbedre brukeropplevelsen (f.eks. gjennom Google Analytics).
          </li>
          {/*
          <li>
            <b>Markedsføring:</b> For å vise relevante annonser og tilbud basert på dine interesser.
          </li>
*/}
        </ul>
        <br />
        <h3 className={h3}>Hvilke typer cookies benyttes?</h3>

        <ul className="list-disc list-inside">
          <li>
            <b>Nødvendige:</b> Påkrevd for at nettsiden skal fungere teknisk.
          </li>
          <li>
            <b>Funksjonelle:</b> Husk valg som språk og innstillinger.
          </li>
          <li>
            <b>Statistikk:</b> Samler anonym informasjon om bruksmønstre.
          </li>
          {/*
                    <li>
            <b>Markedsføring:</b> Brukes for målrettet annonsering.
          </li>
*/}
        </ul>
        <br />
        <h3 className={h3}>Slik kan du administrere cookies</h3>
        <p>
          Du kan når som helst endre eller fjerne samtykke ved å justere
          innstillingene i nettleseren din. Merk at enkelte funksjoner på
          nettsiden kan slutte å fungere dersom du blokkerer nødvendige cookies.
        </p>
        <br />
        <h3 className={h3}>Personvern</h3>
        <p>
          Informasjonskapsler kan i enkelte tilfeller knyttes til
          personopplysninger når du handler hos oss.{" "}
          <Link href="/personvern" className={link}>
            Les mer om hvordan vi behandler persondata i vår
            personvernerklæring.
          </Link>
        </p>
        <br />
        <h3 className={h3}>Kontakt</h3>
        <p>
          Har du spørsmål om bruk av cookies hos {company}, kontakt oss gjerne
          på:
        </p>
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
