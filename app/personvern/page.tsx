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

export default function PrivacyPolicypage() {
  return (
    <div className="w-full bg-white py-10 md:py-20">
      <div className="w-full mx-auto container2 px-4">
        <h1 className={h1}>Personvernserklæring</h1>
        <p className={d}>Sist oppdatert 01. April 2025</p>
        <br />
        <p className={b}>
          {company} er behandlingsansvarlig for behandlingen av
          personopplysninger som beskrevet i denne personvernerklæringen. I
          denne personvernerklæringen forklarer vi hva slags personopplysninger
          vi lagrer og hvordan vi behandler de. Denne personvernerklæringen
          gjelder for: {website}
        </p>
        <br />
        <h5>Personopplysninger vi samler inn og behandler</h5>
        <p>Vi behandler følgende kategorier av personopplysninger:</p>
        <ul className="list-disc list-inside">
          <li>
            <b>Grunnleggende informasjon:</b> navn
          </li>
          <li>
            <b>Kontaktinformasjon:</b> adresse, telefonnummer, epostadresse
          </li>
          {/*
            <li>Konto og profilinformasjon: Innstillinger, preferanser,</li>
            */}
          <li>
            <b>Betalingsinformasjon:</b> Transaksjonsinformasjon,
            betalingsmiddel
          </li>
          <li>
            <b>Kundehistorikk og kundeengasjement:</b> bestillings- og
            leveringsopplysninger, handlekurvbevegelser, rabattkoder,
            lojalitetsprograminformasjon,
          </li>
          {/*<li>
            Kundehistorikk og kundeengasjement: aktive produkter og avtaler samt produkter og tjenester du har hatt tidligere, hvor mye og hvor ofte de brukes, status på produkter/tjenester,
          </li>
          */}
          <li>
            <b>Kundeaktivitet:</b> lese- og handlingshistorikk fra app,
            nettsider eller elektronisk kommunikasjon vi sender ut. Samt teknisk
            informasjon om enhetene du bruker.
          </li>
          <li>
            <b>Cookies:</b> se vår informasjon om cookies her:{" "}
            <Link href="/cookies" className={link}>
              Cookies
            </Link>
          </li>
        </ul>
        <br />
        <p>
          Personopplysningene samles i de fleste tilfeller inn direkte fra deg
          eller de genereres i forbindelse med at du bruker våre tjenester og
          produkter. Når vi henter personopplysninger fra andre kilder, henter
          vi personopplysninger fra følgende kilder:
        </p>
        <br />
        <h2 className={h2}>Hvordan vi bruker personopplysningene</h2>
        <br />
        <h3 className={h3}>Levering av tjeneste/avtaleinngåelse</h3>
        <p>
          Vi bruker dine personopplysninger til å oppfylle våre avtaler med deg,
          det vil si når du har bestilt et produkt eller en tjeneste fra oss.
          Det rettslige grunnlaget for å behandle personopplysninger til dette
          formålet er at behandlingen er nødvendig for å oppfylle en avtale med
          deg.
        </p>
        <br />
        <h3 className={h3}>Administrasjon av kundeforhold</h3>
        <p>
          Vi bruker dine personopplysninger til å administrere vårt kundeforhold
          med deg. Det kan for eksempel være kundeservice, klagebehandling og
          feilretting vedrørende ditt kundeforhold. Det rettslige grunnlaget for
          å behandle personopplysninger til dette formålet er at behandlingen er
          nødvendig for å oppfylle en avtale med deg.
        </p>
        <br />
        <h3 className={h3}>
          Analyse, forretningsutvikling og forbedring av tjenester
        </h3>
        <p>
          Vi arbeider kontinuerlig med å utvikle og forbedre våre tjenester og
          produkter. Mye av dette arbeidet innebærer å analysere ulike former
          for personopplysninger, som for eksempel kundeaktivitet,
          kundehistorikk og konto og profilinformasjon. Det rettslige grunnlaget
          for å behandle personopplysninger til dette formålet er vår
          berettigede interesse.
        </p>
        <br />
        <h3 className={h3}>Tilpasset brukeropplevelse</h3>
        <p>
          Vi tilpasser brukeropplevelsen og kommunikasjonen til ditt
          kundeforhold og dette bruker vi personopplysninger til. Det rettslige
          grunnlaget for å behandle personopplysninger til dette formålet er vår
          berettigede interesse.
        </p>
        <br />
        <h3 className={h3}>Salg og markedsføring</h3>
        <p>
          Vi bruker personopplysninger i forbindelse med salg og markedsføring
          av våre produkter og tjenester, for eksempel ved at du mottar epost
          fra oss. Det rettslige grunnlaget for å behandle personopplysninger
          til dette formålet er vår berettigede interesse. Du har mulighet å
          reservere deg fra deler av denne behandlingen ved å, for eksempel,
          reservere deg fra å motta epost fra oss. I tillegg til dette kan vi
          også be deg om samtykke til å bruke dine personopplysninger til såkalt
          profilering, hvor vi utleder interesser og behov på bakgrunn av dine
          personopplysninger. Hensikten med profilering vil være at
          markedsføringen vår skal bli mer relevant.
        </p>
        <br />
        <h3 className={h3}>Systemovervåking, feilretting mm.</h3>
        <p>
          Vi overvåker våre systemer etter feil og problemer. En del av disse
          prosessene innebærer lagring og behandling av personopplysninger. Det
          rettslige grunnlaget for å behandle personopplysninger til dette
          formålet er vår berettigede interesse.
        </p>
        <br />
        <h3 className={h3}>
          Sikkerhet, avdekking av svindel og kriminelle handlinger
        </h3>
        <p>
          Vi behandler personopplysninger i vårt arbeid med å beskytte våre
          brukere og oss selv mot svindelaktivitet, misbruk og kriminelle
          handlinger. Det rettslige grunnlaget for å behandle personopplysninger
          til dette formålet er vår berettigede interesse.
        </p>
        <br />
        <h3 className={h3}>Overholde rettslige forpliktelser</h3>
        <p>
          I enkelte tilfeller er vi pålagt å behandle personopplysninger av
          hensyn til andre rettslige forpliktelser. Et eksempel på dette er
          informasjon knyttet til salg, som vi er pliktig til å regnskapsføre og
          oppbevare i henhold til bokføringsloven. Det rettslige grunnlaget for
          å behandle personopplysninger til dette formålet er at behandlingen er
          nødvendig for å oppfylle en rettslig forpliktelse som påhviler oss.
        </p>
        <br />
        <h2 className={h2}>Dine rettigheter</h2>
        <p>
          Dersom du ønsker å utøve noen av dine rettigheter, ta kontakt med oss
          på:{" "}
        </p>
        <Link href={`mailto:${email}`} className={link}>
          {email}
        </Link>
        <br />
        <br />
        <h3 className={h3}>Rett til innsyn i egne opplysninger</h3>
        <p>
          Du kan be om en kopi av alle opplysninger vi behandler om deg. Ta
          kontakt på epostadressen ovenfor for å bruke innsynsretten din.
        </p>
        <br />
        <h3 className={h3}>Rett til korrigering av personopplysninger</h3>
        <p>
          Du har rett til å be oss rette eller supplere opplysninger som er
          feilaktige eller misvisende.
        </p>
        <br />
        <h3 className={h3}>Retten til sletting av personopplysninger</h3>
        <p>
          Du har rett til å få dine personopplysninger slettet uten ugrunnet
          opphold. Du kan derfor når som helst be oss slette opplysninger om deg
          selv. Men merk at informasjon som vi er pålagt beholde av hensyn til
          andre rettslige forpliktelser (som fore eksempel bokføringsloven) ikke
          vil bli slettet.
        </p>
        <br />
        <h3 className={h3}>Begrensning av behandling av personopplysninger</h3>
        <p>
          I noen situasjoner kan du også be oss begrense behandlingen av
          opplysninger om deg. Dette gjør du ved å administrere samtykker eller
          reservasjoner i våre løsninger.
        </p>
        <br />
        <h3 className={h3}>
          Protestere mot en behandling av personopplysninger
        </h3>
        <p>
          Dersom vi behandler opplysninger om deg med grunnlag i våre oppgaver
          eller på bakgrunn av en interesseavveining, har du rett til å
          protestere på vår behandling av opplysninger om deg. Dette gjør du ved
          å administrere samtykker eller reservasjoner i våre løsninger.
        </p>
        <br />
        <h3 className={h3}>Dataportabilitet</h3>
        <p>
          Du har rett til å få utlevert dine personopplysninger i et
          strukturert, alminnelig anvendt og maskinlesbart format. Ta kontakt på
          epostadressen ovenfor for å få utlevert dine personopplysninger.
        </p>
        <br />
        <h3 className={h3}>
          Du kan klage på vår behandling av personopplysninger
        </h3>
        <p>
          Vi håper du vil si ifra dersom du mener vi ikke overholder reglene i
          personopplysningsloven. Si da gjerne først i fra gjennom den kontakten
          eller kanalen du allerede har etablert med oss. Du kan også klage over
          vår behandling av personopplysninger. Dette gjør du til Datatilsynet.
        </p>
      </div>
    </div>
  );
}
