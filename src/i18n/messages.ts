import type { Locale } from "./config";

export type Section = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
};

/**
 * Every locale must provide every key. `satisfies Record<Locale, Messages>`
 * makes a missing or extra key a compile error, and `messages.test.ts` checks
 * that no string is empty and that section ids match across locales.
 */
export type Messages = {
  languageName: string;
  skipToContent: string;
  nav: {
    label: string;
    home: string;
    privacy: string;
    contact: string;
    otherLanguage: string;
  };
  privacy: {
    title: string;
    lead: string;
    updated: string;
    sections: Section[];
    contactLink: string;
  };
  contact: {
    title: string;
    lead: string;
    emailLabel: string;
    emailPending: string;
    securityHeading: string;
    securityBody: string;
    securityLink: string;
    privacyHeading: string;
    privacyLink: string;
  };
};

const en: Messages = {
  languageName: "English",
  skipToContent: "Skip to content",
  nav: {
    label: "Primary",
    home: "Home",
    privacy: "Privacy",
    contact: "Contact",
    otherLanguage: "Polski",
  },
  privacy: {
    title: "Privacy",
    lead: "This website collects no personal data from its visitors beyond what any web server must process to deliver a page. This page explains what that is.",
    updated: "Last updated: 7 December 2026",
    sections: [
      {
        id: "not-done",
        title: "What this website does not do",
        items: [
          "It has no user accounts and no sign-in.",
          "It has no forms that collect data.",
          "It sets no cookies.",
          "It uses no analytics, advertising or tracking scripts.",
          "It loads no fonts, scripts or content from other websites. Fonts are served from this site.",
        ],
      },
      {
        id: "server-logs",
        title: "What the server records",
        paragraphs: [
          "Like any web server, the server that delivers this site records technical data about each request: the IP address, the date and time, the requested address, the response status, and the browser and operating system as reported by the browser. This data is used to operate and protect the website, for example to detect abuse and faults. It is not combined with other data and is not used to identify visitors.",
          "The legal basis is the studio's legitimate interest in running a secure website (Article 6(1)(f) of the GDPR).",
        ],
      },
      {
        id: "retention",
        title: "How long logs are kept",
        paragraphs: [
          "Logs are rotated automatically and kept only as long as needed for security and operation.",
        ],
      },
      {
        id: "controller",
        title: "Who is responsible",
        paragraphs: [
          "Hauratrons Interactive A.I. Studio is responsible for this website. Full legal identity and postal address will be published here before the site launches.",
        ],
      },
      {
        id: "hosting",
        title: "Hosting",
        paragraphs: [
          "The hosting provider and the server location will be named here once they are chosen.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        paragraphs: [
          "Under the GDPR you may ask for access to personal data held about you, for its correction or erasure, and for restriction of its processing, and you may object to it. You also have the right to lodge a complaint with a supervisory authority. In Poland this is the President of the Personal Data Protection Office (UODO).",
        ],
      },
      {
        id: "changes",
        title: "Changes",
        paragraphs: [
          "If the website changes in a way that affects this notice, this page and the date above will be updated.",
        ],
      },
    ],
    contactLink: "How to contact the studio",
  },
  contact: {
    title: "Contact",
    lead: "The studio does not run a contact form, so this website collects no message data.",
    emailLabel: "Email",
    emailPending: "A public contact address will be published here before launch.",
    securityHeading: "Security reports",
    securityBody:
      "A dedicated security contact will be published on the Security page together with the first public release of a product.",
    securityLink: "Security",
    privacyHeading: "Privacy",
    privacyLink: "What this website does and does not collect",
  },
};

const pl: Messages = {
  languageName: "Polski",
  skipToContent: "Przejdź do treści",
  nav: {
    label: "Główna",
    home: "Start",
    privacy: "Prywatność",
    contact: "Kontakt",
    otherLanguage: "English",
  },
  privacy: {
    title: "Prywatność",
    lead: "Ta strona nie zbiera od odwiedzających danych osobowych poza tym, co musi przetworzyć każdy serwer WWW, żeby wyświetlić stronę. Poniżej wyjaśniamy, co to jest.",
    updated: "Ostatnia aktualizacja: 7 grudnia 2026",
    sections: [
      {
        id: "not-done",
        title: "Czego ta strona nie robi",
        items: [
          "Nie ma kont użytkowników ani logowania.",
          "Nie ma formularzy zbierających dane.",
          "Nie ustawia plików cookie.",
          "Nie używa analityki, reklam ani skryptów śledzących.",
          "Nie ładuje czcionek, skryptów ani treści z innych serwisów. Czcionki są serwowane z tej strony.",
        ],
      },
      {
        id: "server-logs",
        title: "Co zapisuje serwer",
        paragraphs: [
          "Jak każdy serwer WWW, serwer udostępniający tę stronę zapisuje dane techniczne o każdym żądaniu: adres IP, datę i godzinę, żądany adres, kod odpowiedzi oraz przeglądarkę i system operacyjny zgłaszane przez przeglądarkę. Dane służą do utrzymania i ochrony strony, na przykład do wykrywania nadużyć i awarii. Nie łączymy ich z innymi danymi i nie używamy ich do identyfikowania odwiedzających.",
          "Podstawą prawną jest prawnie uzasadniony interes studia w prowadzeniu bezpiecznej strony (art. 6 ust. 1 lit. f RODO).",
        ],
      },
      {
        id: "retention",
        title: "Jak długo przechowujemy dzienniki",
        paragraphs: [
          "Dzienniki są rotowane automatycznie i przechowywane tylko tak długo, jak jest to potrzebne do zapewnienia bezpieczeństwa i działania strony.",
        ],
      },
      {
        id: "controller",
        title: "Kto odpowiada za stronę",
        paragraphs: [
          "Za tę stronę odpowiada Hauratrons Interactive A.I. Studio. Pełne dane prawne i adres korespondencyjny zostaną opublikowane tutaj przed uruchomieniem strony.",
        ],
      },
      {
        id: "hosting",
        title: "Hosting",
        paragraphs: [
          "Nazwa dostawcy hostingu i lokalizacja serwera zostaną podane tutaj po ich wyborze.",
        ],
      },
      {
        id: "rights",
        title: "Twoje prawa",
        paragraphs: [
          "Zgodnie z RODO możesz żądać dostępu do danych osobowych, które o Tobie przetwarzamy, ich sprostowania lub usunięcia oraz ograniczenia przetwarzania, a także możesz wnieść sprzeciw. Masz też prawo wnieść skargę do organu nadzorczego. W Polsce jest nim Prezes Urzędu Ochrony Danych Osobowych (UODO).",
        ],
      },
      {
        id: "changes",
        title: "Zmiany",
        paragraphs: [
          "Jeśli zmiana strony wpłynie na tę informację, zaktualizujemy tę stronę i datę powyżej.",
        ],
      },
    ],
    contactLink: "Jak skontaktować się ze studiem",
  },
  contact: {
    title: "Kontakt",
    lead: "Studio nie prowadzi formularza kontaktowego, więc ta strona nie zbiera żadnych danych z wiadomości.",
    emailLabel: "E-mail",
    emailPending: "Publiczny adres kontaktowy zostanie podany tutaj przed uruchomieniem strony.",
    securityHeading: "Zgłoszenia dotyczące bezpieczeństwa",
    securityBody:
      "Dedykowany kontakt do spraw bezpieczeństwa zostanie opublikowany na stronie Security (po angielsku) razem z pierwszym publicznym wydaniem produktu.",
    securityLink: "Security (po angielsku)",
    privacyHeading: "Prywatność",
    privacyLink: "Co ta strona zbiera, a czego nie",
  },
};

export const messages = { en, pl } satisfies Record<Locale, Messages>;
