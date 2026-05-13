import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: 'hr',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      hr: {
        translation: {
          nav: {
            home: 'Početna',
            services: 'Usluge',
            projects: 'Projekti',
            about: 'O nama',
            contact: 'Kontakt',
            consultancy: 'Savjetovanje i inženjering',
            design: 'Dizajn',
            construction: 'Gradnja',
            maintenance: 'Održavanje',
            designBuild: 'Dizajn i gradnja',
          },
          hero: {
            title: 'Izgradnja staza,<br />stvaranje iskustava',
            subtitle: 'Profesionalna izgradnja infrastrukture za brdski biciklizam koja je savršeno prilagođena vašim specifičnim potrebama',
            cta: 'Pogledajte naše projekte',
            cta2: 'Stupite u kontakt',
          },
          expertise: {
            title: 'Naša stručnost',
            subtitle: 'Specijalizirane usluge izgradnje za vozače svih razina',
            learnMore: 'Saznajte više',
            consultancy: {
              desc: 'Strateške studije izvedivosti, procjene lokacija i tehnički inženjering za održivu biciklističku infrastrukturu.',
            },
            design: {
              desc: 'Kreativan i funkcionalan dizajn trail centara, skill parkova i pumptrack staza prilagođen vašim potrebama.',
            },
            construction: {
              desc: 'Profesionalna izgradnja koristeći specijaliziranu mehanizaciju i ručnu završnu obradu za izdržljivu infrastrukturu.',
            },
            maintenance: {
              desc: 'Očuvanje kvalitete i sigurnosti vaše infrastrukture kroz rutinske inspekcije i profesionalne popravke.',
            },
          },
          cta: {
            title: 'Spremni za realizaciju vaše vizije?',
            subtitle: "Stvorimo nešto nevjerojatno zajedno. Kontaktirajte nas za konzultacije.",
            button: 'Započnite svoj projekt',
          },
          footer: {
            description: 'Profesionalna izgradnja infrastrukture za brdski biciklizam koja je savršeno prilagođena vašim specifičnim potrebama',
            quickLinks: 'Brze poveznice',
            services: 'Usluge',
            followUs: 'Pratite nas',
            contact: 'Kontakt',
            vat: 'PDV',
            rights: 'Sva prava pridržana.',
            privacy: 'Pravila privatnosti',
            terms: 'Uvjeti pružanja usluge',
          },
          about: {
            title: 'Strast susreće preciznost',
            p1: 'A2Trails su osnovali vozači, za vozače. Naš tim kombinira duboku strast prema brdskom biciklizmu, BMX-u i skateboardingu s profesionalnim iskustvom u gradnji za dizajn i izgradnju vrhunskih objekata.',
            p2: 'Od pumptrack staza i trail centara do skill parkova, svaki projekt pažljivo je prilagođen vašim potrebama. Isporučujemo prostore koji daju prioritet protoku, sigurnosti i održivosti.',
            stats: {
              experience: 'Godina iskustva',
              projects: 'Završenih projekata',
            },
            approach: {
              title: 'Naš pristup',
              community: {
                title: 'Fokus na zajednicu',
                desc: 'Blisko surađujemo s lokalnim zajednicama kako bismo osigurali da naši projekti zadovoljavaju njihove potrebe i postanu omiljena mjesta okupljanja.',
              },
              design: {
                title: 'Prilagođeni dizajn',
                desc: 'Analiziramo teren, potrebe vozača i okolišne čimbenike kako bismo stvorili optimalne dizajne koji maksimiziraju protok i izazov.',
              },
              quality: {
                title: 'Kvalitetna gradnja',
                desc: 'Koristeći profesionalnu opremu i dokazane tehnike, gradimo objekte koji odolijevaju vremenu i intenzivnoj upotrebi.',
              },
              pricing: {
                title: 'Konkurentne cijene',
                desc: 'Nudimo visokokvalitetnu gradnju po konkurentnim cijenama jer smo neovisna tvrtka bez naknada za franšizu.',
              },
            },
            team: {
              title: 'Upoznajte tim',
              anton: {
                role: 'Osnivač i dizajner',
                desc: 'Krajobrazni arhitekt s 5 godina iskustva u izgradnji staza.',
              },
              ward: {
                role: 'Vanjski dizajner - Dirt Jumps',
                desc: 'Posvećeni graditelj staza s okom za detalje.',
              },
              jelle: {
                role: 'Vanjski dizajner - Urban solution',
                desc: 'Stručnjak za ulične instalacije usmjerene na BMX vozače.',
              },
              rafael: {
                role: 'Vanjski shaper',
                desc: 'Iskusni MX vozač koji nikada ne ostavlja alat dok posao nije gotov.',
              },
            },
            cta: {
              title: "Gradimo zajedno",
              subtitle: "Imate projekt na umu? Voljeli bismo ga čuti i razgovarati o tome kako možemo oživjeti vašu viziju.",
              button: 'Započnite razgovor',
            },
          },
          projects: {
            title: 'Naši projekti',
            subtitle: 'Prikazujemo našu predanost kvaliteti i održivoj biciklističkoj infrastrukturi diljem Europe.',
            directory: 'Imenik projekata',
            browse: 'Pregledajte naš potpuni portfelj projekata gdje smo pomagali, planirali, konstruirali i dizajnirali više vrsta infrastrukture.',
            search: 'Traži po gradu ili projektu...',
            filter: 'Filter:',
            all: 'Sve',
            table: {
              project: 'Projekt',
              category: 'Kategorija',
              location: 'Lokacija',
              services: 'Usluge',
              year: 'Godina',
            },
            noResults: 'Nisu pronađeni projekti koji odgovaraju vašim kriterijima.',
            clearFilters: 'Očisti sve filtre',
            cta: {
              title: 'Imate projekt na umu?',
              subtitle: 'Stvorimo nešto nevjerojatno zajedno. Od početne izvedivosti do konačne izgradnje, s vama smo na svakom koraku.',
              button: 'Stupite u kontakt',
            },
            categories: {
              pumptrack: 'Pumptrack',
              skillPark: 'Skill Park',
              trailCenter: 'Trail Center',
              dirtJumps: 'Dirt Jumps',
            },
          },
          contact: {
            title: 'Stupite u kontakt',
            subtitle: 'Spremni za početak projekta? Ispunite obrazac u nastavku ili nam se obratite izravno.',
            info: 'Informacije za kontakt',
            phone: 'Telefon',
            email: 'E-mail',
            office: 'Ured',
            vat: 'OIB/PDV',
            hours: {
              title: 'Radno vrijeme',
              monFri: 'Ponedjeljak - Petak',
              weekend: 'Vikend',
              hoursRange: '8:00 - 18:00',
              closed: 'Zatvoreno',
            },
            form: {
              name: 'Ime *',
              namePlaceholder: 'Vaše ime',
              email: 'E-mail *',
              emailPlaceholder: 'Vaš e-mail',
              phone: 'Telefon',
              phonePlaceholder: 'Vaš broj telefona',
              projectType: 'Vrsta projekta *',
              projectTypePlaceholder: 'Odaberite vrstu projekta',
              details: 'Detalji projekta *',
              detailsPlaceholder: 'Recite nam nešto o svom projektu, lokaciji, vremenskom okviru i specifičnim zahtjevima...',
              submit: 'Pošalji poruku',
              sending: 'Slanje...',
              sendAnother: 'Pošalji drugu poruku',
              success: 'Hvala vam na poruci! Primili smo vaš upit i javit ćemo vam se uskoro.',
              error: 'Nešto je pošlo po zlu. Molimo kontaktirajte nas izravno na antonarnauts@a2trails.com.',
            },
          },
          seo: {
            privacy: 'Pravila privatnosti za A2Trails - Informacije o tome kako postupamo s vašim osobnim podacima.',
            terms: 'Uvjeti pružanja usluge za A2Trails - Profesionalni ugovor i smjernice za naše projekte.',
          },
          services: {
            template: {
              solutions: 'Stručna rješenja za modernu infrastrukturu',
              ready: 'Spremni za razgovor o vašim potrebama za {{service}}?',
              getInTouch: 'Stupite u kontakt',
            },
            consultancy: {
              title: 'Savjetovanje i inženjering',
              subtitle: 'Strateško planiranje i tehnička ekspertiza za održivu biciklističku infrastrukturu',
              feasibility: {
                title: 'Studije izvedivosti i utjecaja',
                desc: 'Sveobuhvatna analiza potencijala lokacije, utjecaja na okoliš i potreba zajednice.',
                features: [
                  'Procjena potencijala lokacije',
                  'Analiza utjecaja na okoliš',
                  'Ankete o potrebama zajednice',
                  'Procjena rizika',
                  'Provjera usklađenosti s propisima',
                ],
              },
              engineering: {
                title: 'Tehnički inženjering',
                desc: 'Precizno inženjerstvo za odvodnju, stabilnost tla i strukturalne tehničke značajke.',
                features: [
                  'Dizajn prilagođene odvodnje',
                  'Analiza sastava tla',
                  'Strukturalni inženjering',
                  'Tehničke specifikacije',
                  'Strategija nabave materijala',
                  'Revizija sigurnosnih standarda',
                ],
              },
              strategic: {
                title: 'Strateško planiranje',
                desc: 'Dugoročno master planiranje za mreže staza i integraciju biciklističkih parkova.',
                features: [
                  'Razvoj master plana',
                  'Strategija fazne implementacije',
                  'Podrška za potpore i financiranje',
                  'Planiranje održavanja',
                  'Dizajni spremni za budućnost',
                ],
              },
              cta: {
                title: 'Stručni savjet',
                subtitle: 'Trebate tehničko vodstvo za svoj projekt? Naš inženjerski tim spreman je pomoći.',
                button: 'Konzultirajte se s nama',
              },
            },
            design: {
              title: 'Dizajn',
              subtitle: 'Kreativni i funkcionalni dizajni staza koji maksimiziraju protok i iskustvo vozača',
              micro: {
                title: 'Mikro dizajn',
                desc: 'Dizajniranje specifičnih staza prilagođenih lokalnim zahtjevima i skupinama korisnika.',
                features: [
                  'Analiza lokalne potražnje',
                  'Specifični tlocrti staza',
                  'Ciljanje skupina korisnika',
                  'Tehnički nacrti značajki',
                  'Dizajn tehničkih prepreka',
                  'Značajke temeljene na napretku',
                ],
              },
              meso: {
                title: 'Mezo dizajn',
                desc: 'Besprijekorna integracija biciklističke infrastrukture u okolne parkove ili sportske komplekse.',
                features: [
                  'Integracija u parkove i sportske zone',
                  'Krajobrazna arhitektura',
                  'Sinergija višestruke namjene',
                  'Pristupačnost i protok',
                  'Estetska integracija',
                  'Usklađivanje s okolišem',
                ],
              },
              macro: {
                title: 'Makro dizajn',
                desc: 'Strateško planiranje velikih razmjera za rekreacijske mreže i trail centre radi aktivacije turizma.',
                features: [
                  'Planiranje regionalne mreže',
                  'Master planovi trail centara',
                  'Strategija aktivacije turizma',
                  'Planiranje ekonomskog utjecaja',
                  'Dugoročna održivost',
                ],
              },
              cta: {
                title: 'Kreativna vizija',
                subtitle: 'Spremni vidjeti kako vaš projekt dobiva oblik? Neka naši dizajneri stvore viziju.',
                button: 'Započnite dizajniranje',
              },
            },
            construction: {
              title: 'Gradnja',
              subtitle: 'Profesionalna izgradnja staza s fokusom na izdržljivost, sigurnost i protok',
              pumptracks: {
                title: 'Pumptrack staze',
                desc: 'Profesionalne asfaltne pumptrack staze izgrađene za izdržljivost i savršen protok.',
                features: [
                  'Asfaltiranje',
                  'Savršena geometrija',
                  'Izdržljivost u svim uvjetima',
                  'Minimalno održavanje',
                  'Pristupačnost za sve korisnike',
                  'Precizno oblikovanje',
                ],
              },
              mtbTrails: {
                title: 'MTB staze',
                desc: 'Održiva izgradnja staza koja poštuje prirodni okoliš uz pružanje maksimalne zabave.',
                features: [
                  'Usklađivanje s prirodnim terenom',
                  'Održiva odvodnja',
                  'Kontrola erozije',
                  'Tehničke značajke staze',
                  'Ekspertiza u flow stazama',
                  'Zaštita okoliša',
                ],
              },
              jumpTracks: {
                title: 'Jump staze',
                desc: 'Tehničke skakaonice dizajnirane za napredak i "airtime".',
                features: [
                  'Precizno oblikovanje zemlje',
                  'Linije temeljene na napretku',
                  'Dizajn fokusiran na sigurnost',
                  'Tehnička geometrija skokova',
                  'Ekspertiza u zbijanju tla',
                  'Podešavanje i testiranje',
                ],
              },
              skillTracks: {
                title: 'Skill staze',
                desc: 'Edukativne staze s tehničkim preprekama za poboljšanje vještina rukovanja biciklom.',
                features: [
                  'Tehničke prepreke',
                  'Elementi ravnoteže',
                  'Zone napretka',
                  'Sigurno okruženje za učenje',
                  'Drvene konstrukcije',
                  'Specifični izazovi vještina',
                ],
              },
              bmxTracks: {
                title: 'BMX staze',
                desc: 'Profesionalne trkaće staze i freestyle parkovi dizajnirani za BMX sportaše.',
                features: [
                  'UCI standardna geometrija',
                  'Integracija startnih vrata',
                  'Pro-section linije',
                  'Tehničke ritam sekcije',
                  'Asfaltirani ili zemljani zavoji',
                  'Površine spremne za utrke',
                ],
              },
              eMotoTracks: {
                title: 'E-Moto staze',
                desc: 'Specijalizirane staze za električni motocross, s fokusom na upravljanje snagom i trakciju.',
                features: [
                  'Održiva stabilizacija tla',
                  'Tehničke sekcije uspona',
                  'Ojačane površine staza',
                ],
              },
              cta: {
                title: 'Izgrađeno da traje',
                subtitle: 'Spremni za početak radova? Naš tim donosi desetljeća iskustva.',
                button: 'Gradite s nama',
              },
            },
            maintenance: {
              title: 'Održavanje',
              subtitle: 'Očuvanje kvalitete i sigurnosti vaše biciklističke infrastrukture',
              asphalt: {
                title: 'Asfaltne pumptrack staze',
                desc: 'Specijalizirano održavanje asfaltnih površina za dugotrajne performanse.',
                features: [
                  'Popravak pukotina',
                  'Sanacija erozije',
                  'Sigurnosne linije',
                  'Sigurnosne inspekcije',
                  'Popravak površine',
                ],
              },
              gravelDirt: {
                title: 'Šljunčane i zemljane staze',
                desc: 'Održavanje prirodnih staza kroz stručno oblikovanje i upravljanje erozijom.',
                features: [
                  'Preoblikovanje',
                  'Sanacija erozije',
                  'Inspekcija i popravak elemenata',
                  'Signalizacija i paneli s informacijama',
                  'Zeleno održavanje',
                ],
              },
              green: {
                title: 'Zeleno održavanje',
                desc: 'Ekološko upravljanje okolicom radi očuvanja vidljivosti i estetike.',
                features: [
                  'Kontrola vegetacije',
                  'Obrezivanje raslinja',
                  'Upravljanje invazivnim vrstama',
                  'Pristupačnost staza',
                ],
              },
              cta: {
                title: 'Zaštitite svoju investiciju',
                subtitle: 'Redovito održavanje produžuje životni vijek i osigurava maksimalnu sigurnost.',
                button: 'Zakažite održavanje',
              },
            },
          },
          privacy: {
            title: "Pravila privatnosti: A2Trails",
            lastUpdated: "Zadnje ažuriranje: 12. ožujka 2026.",
            controller: {
              title: "1. Voditelj obrade podataka",
              text: "Subjekt odgovoran za obradu vaših osobnih podataka je:",
              company: "Naziv tvrtke",
              office: "Sjedište",
              cbe: "OIB Broj",
              email: "E-mail za kontakt"
            },
            legalBasis: {
              title: "2. Pravna osnova za obradu",
              text: "Osobne podatke obrađujemo samo kada postoji valjana pravna osnova prema članku 6. stavku 1. GDPR-a:",
              contractual: "Ugovorna nužnost: Za pružanje ponuda za dizajn, izgradnju ili održavanje MTB staza.",
              legal: "Pravna obveza: Za obvezne prijave socijalnog osiguranja ili porezno izvještavanje.",
              consent: "Privola: Kada se pretplatite na naš newsletter ili koristite neobavezne kolačiće.",
              legitimate: "Legitimni interes: Za osiguranje sigurnosti naše web stranice i komunikaciju s partnerima."
            },
            categories: {
              title: "3. Kategorije prikupljenih podataka",
              text: "Prikupljamo i obrađujemo sljedeće kategorije podataka:",
              identification: "Identifikacijski podaci: Ime, adresa, telefonski broj i e-mail.",
              professional: "Profesionalni podaci: Naziv tvrtke, PDV broj i lokacija projekta (GPS koordinate).",
              technical: "Tehnički podaci: IP adresa, vrsta preglednika i trajanje posjeta."
            },
            retention: {
              title: "4. Razdoblja čuvanja",
              text: "Podaci se čuvaju onoliko dugo koliko je potrebno za svrhe za koje su prikupljeni:",
              accounting: "Računovodstveni/Porezni podaci: Strogo 7 godina.",
              contractual: "Ugovorni dokumenti: 10 godina nakon završetka ugovora (radi odgovornosti za građevinske radove).",
              requests: "Upiti za kontakt: 1 godina ako se ne sklopi ugovor."
            },
            sharing: {
              title: "5. Dijeljenje i prijenos podataka",
              text: "Podaci se mogu dijeliti s:",
              subcontractors: "Podizvođači: Specijalizirani izvođači radova, strogo pod ugovorom o obradi podataka.",
              authorities: "Javna tijela: Za obveznu registraciju prisutnosti na gradilištu.",
              it: "IT pružatelji: Usluge hostinga i oblaka."
            },
            rights: {
              title: "6. Prava ispitanika",
              text: "Prema zakonima EU i lokalnim zakonima, imate sljedeća prava:",
              access: "Pravo na pristup: Da znate koje podatke imamo.",
              rectification: "Pravo na ispravak: Za ispravak netočnih podataka.",
              erasure: "Pravo na brisanje (\"Pravo na zaborav\"): Podložno zakonskim obvezama čuvanja.",
              restriction: "Pravo na ograničenje: Za privremeno zaustavljanje obrade.",
              portability: "Pravo na prenosivost podataka: Za primanje podataka u strukturiranom formatu."
            },
            security: {
              title: "7. Sigurnosne mjere",
              text: "Provodimo tehničke i organizacijske mjere za zaštitu podataka od neovlaštenog pristupa, gubitka ili uništenja."
            },
            complaints: {
              title: "8. Prigovori",
              text: "Ako smatrate da se vašim podacima loše rukuje, imate pravo podnijeti prigovor nadležnom tijelu za zaštitu podataka."
            }
          },
          terms: {
            title: "Uvjeti pružanja usluge: A2Trails",
            partnership: {
              title: "1. Naše partnerstvo",
              text: "Ovi Uvjeti pružanja usluge definiraju profesionalni odnos između A2Trails i Klijenta. Gradimo sa strašću i preciznošću."
            },
            intellectualProperty: {
              title: "2. Intelektualno vlasništvo",
              text: "Naši dizajni staza rezultat su specijaliziranog inženjeringa i kreativne vizije te su zaštićeni autorskim pravom.",
              authorizedUse: "Ovlaštena uporaba: Klijentu se daje ekskluzivna licenca za korištenje staze na dogovorenoj lokaciji.",
              protection: "Zaštita rada: Klijent pristaje da neće replicirati ili kopirati naše tehničke značajke bez pismenog pristanka.",
              modifications: "Izmjene: Sve značajne strukturalne promjene moraju se prvo dogovoriti s nama radi sigurnosnih standarda."
            },
            warranty: {
              title: "3. Jamstvo i održavanje",
              text: "Stojimo iza kvalitete naše gradnje.",
              limited: "3-godišnje ograničeno jamstvo: Na nedostatke u izradi, pod uvjetom da se staza održava prema priručniku.",
              structural: "Strukturalni integritet: Odgovornost za stabilnost prema zakonu.",
              exclusions: "Isključenja: Jamstvo ne pokriva štetu od prirodnih katastrofa, nedostatak rutinskog održavanja ili neovlaštene izmjene."
            },
            ownership: {
              title: "4. Vlasništvo i plaćanje",
              retention: "Zadržavanje vlasništva: Svi materijali i gotov rad ostaju vlasništvo tvrtke do potpune isplate završnog računa.",
              payment: "Uvjeti plaćanja: Cijenimo pravovremena plaćanja. Kasna plaćanja povlače zatezne kamate."
            },
            confidentiality: {
              title: "5. Povjerljivost",
              text: "Klijent pristaje tretirati tehničke informacije o gradnji kao povjerljive."
            },
            dispute: {
              title: "6. Rješavanje sporova",
              text: "Preferiramo dogovor. U slučaju spora, pokušat će se medijacija prije suda."
            }
          },
        },
      },
      en: {
        translation: {
          nav: {
            home: 'Home',
            services: 'Services',
            projects: 'Projects',
            about: 'About',
            contact: 'Contact',
            consultancy: 'Consultancy & Engineering',
            design: 'Design',
            construction: 'Construction',
            maintenance: 'Maintenance',
            designBuild: 'Design and Build',
          },
          hero: {
            title: 'Building Tracks,<br />Creating Experiences',
            subtitle: 'Professional construction of mountain biking infrastructure that is perfectly adapted to your specific needs',
            cta: 'View Our Projects',
            cta2: 'Get In Touch',
          },
          expertise: {
            title: 'Our Expertise',
            subtitle: 'Specialized construction services for riders of all levels',
            learnMore: 'Learn More',
            consultancy: {
              desc: 'Strategic feasibility studies, site assessments, and technical engineering for sustainable biking and mountain-biking infrastructure.',
            },
            design: {
              desc: 'Creative and functional design of trail centers, skill parks, and pump tracks tailored to your specific needs.',
            },
            construction: {
              desc: 'Professional building using specialized machinery and hand-finishing for durable, high-quality bike infrastructure.',
            },
            maintenance: {
              desc: 'Preserving the quality and safety of your infrastructure through routine inspections and professional repairs.',
            },
          },
          cta: {
            title: 'Ready to Build Your Vision?',
            subtitle: "Let's create something amazing together. Contact us for a consultation.",
            button: 'Start Your Project',
          },
          footer: {
            description: 'Professional construction of mountain biking infrastructure that is perfectly adapted to your specific needs',
            quickLinks: 'Quick Links',
            services: 'Services',
            followUs: 'Follow Us',
            contact: 'Contact',
            vat: 'VAT',
            rights: 'All rights reserved.',
            privacy: 'Privacy Policy',
            terms: 'Terms of Service',
          },
          about: {
            title: 'Passion Meets Precision',
            p1: 'A2Trails was founded by riders, for riders. Our team combines a deep passion for mountain biking, BMX, and skateboarding with professional construction expertise to design and build world-class riding facilities.',
            p2: 'From pump tracks and trail centers to skill parks, every project is carefully tailored to your needs. We deliver spaces that prioritize flow, safety, durability, and sustainability—built with the same attention to detail we expect as riders ourselves.',
            stats: {
              experience: 'Years Experience',
              projects: 'Projects Completed',
            },
            approach: {
              title: 'Our Approach',
              community: {
                title: 'Community Focus',
                desc: 'We work closely with local communities to ensure our projects meet their needs and become beloved gathering places.',
              },
              design: {
                title: 'Adapted Design',
                desc: 'We analyze terrain, rider needs, and environmental factors to create optimal designs that maximize flow, challenge, and sustainability.',
              },
              quality: {
                title: 'Quality Construction',
                desc: 'Using professional-grade equipment and proven techniques, we build facilities that stand the test of time and heavy use.',
              },
              pricing: {
                title: 'Competitive Pricing',
                desc: 'We offer high-quality construction at competitive rates because we are an independent firm with no franchise fees.',
              },
            },
            team: {
              title: 'Meet The Team',
              anton: {
                role: 'Founder & Designer',
                desc: 'Landscape architect with 5 years of track building experience.',
              },
              ward: {
                role: 'Freelance designer - Dirt Jumps',
                desc: 'Dedicated trail builder with an eye for detail.',
              },
              jelle: {
                role: 'Freelance Designer - Urban solutions',
                desc: 'Expert in street installations focused on BMX riders',
              },
              rafael: {
                role: 'Freelance Shaper',
                desc: 'Experienced MX rider who will never put his tools down before the job is done',
              },
            },
            cta: {
              title: "Let's Build Together",
              subtitle: "Have a project in mind? We'd love to hear about it and discuss how we can bring your vision to life.",
              button: 'Start a Conversation',
            },
          },
          projects: {
            title: 'Our Projects',
            subtitle: 'Showcasing our commitment to quality, flow, and sustainable bike infrastructure across Europe.',
            directory: 'Project Directory',
            browse: 'Browse our complete portfolio of projects where we assisted, planned, constructed and designed multiple types of mountain biking infrastructure.',
            search: 'Search by city or project...',
            filter: 'Filter:',
            all: 'All',
            table: {
              project: 'Project',
              category: 'Category',
              location: 'Location',
              services: 'Services',
              year: 'Year',
            },
            noResults: 'No projects found matching your criteria.',
            clearFilters: 'Clear all filters',
            cta: {
              title: 'Have a Project in Mind?',
              subtitle: 'Let\'s build something incredible together. From initial feasibility to final construction, we\'re with you every step of the way.',
              button: 'Get in Touch',
            },
            categories: {
              pumptrack: 'Pumptrack',
              skillPark: 'Skill Park',
              trailCenter: 'Trail Center',
              dirtJumps: 'Dirt Jumps',
            },
          },
          contact: {
            title: 'Get In Touch',
            subtitle: 'Ready to start your project? Fill out the form below or reach out directly.',
            info: 'Contact Information',
            phone: 'Phone',
            email: 'Email',
            office: 'Office',
            vat: 'VAT',
            hours: {
              title: 'Office Hours',
              monFri: 'Monday - Friday',
              weekend: 'Weekend',
              hoursRange: '8am - 6pm',
              closed: 'Closed',
            },
            form: {
              name: 'Name *',
              namePlaceholder: 'Your name',
              email: 'Email *',
              emailPlaceholder: 'Your email',
              phone: 'Phone',
              phonePlaceholder: 'Your phone number',
              projectType: 'Project Type *',
              projectTypePlaceholder: 'Select a project type',
              details: 'Project Details *',
              detailsPlaceholder: 'Tell us about your project, location, timeline, and any specific requirements...',
              submit: 'Send Message',
              sending: 'Sending...',
              sendAnother: 'Send another message',
              success: 'Thank you for your message! We have received your request and will get back to you soon.',
              error: 'Something went wrong. Please ensure you have verified your email with Formspree or contact us directly at antonarnauts@a2trails.com.',
            },
          },
          seo: {
            privacy: 'Privacy Policy for A2Trails - Information on how we handle your personal data.',
            terms: 'Terms of Service for A2Trails - Professional agreement and guidelines for our projects.',
          },
          services: {
            template: {
              solutions: 'Expert Solutions for Modern Infrastructure',
              ready: 'Ready to discuss your {{service}} needs?',
              getInTouch: 'Get In Touch',
            },
            consultancy: {
              title: 'Consultancy & Engineering',
              subtitle: 'Strategic planning and technical expertise for sustainable bike infrastructure',
              feasibility: {
                title: 'Feasibility & Impact Studies',
                desc: 'Comprehensive analysis of site potential, environmental impact, and community needs to ensure project viability.',
                features: [
                  'Site potential assessment',
                  'Environmental impact analysis',
                  'Community need surveys',
                  'Risk assessment',
                  'Regulatory compliance check',
                ],
              },
              engineering: {
                title: 'Technical Engineering',
                desc: 'Precision engineering for drainage, soil stability, and structural technical features.',
                features: [
                  'Adapted drainage design',
                  'Soil composition analysis',
                  'Structural engineering',
                  'Technical specifications',
                  'Material sourcing strategy',
                  'Safety standards audit',
                ],
              },
              strategic: {
                title: 'Strategic Planning',
                desc: 'Long-term master planning for trail networks and urban bike park integration.',
                features: [
                  'Master plan development',
                  'Phased implementation strategy',
                  'Grant & funding support',
                  'Maintenance planning',
                  'Future-proofing designs',
                ],
              },
              cta: {
                title: 'Expert Advice',
                subtitle: 'Need technical guidance for your project? Our engineering team is ready to help you navigate the complexities of trail building.',
                button: 'Consult with Us',
              },
            },
            design: {
              title: 'Design',
              subtitle: 'Creative and functional trail designs that maximize flow and rider experience',
              micro: {
                title: 'Micro Design',
                desc: 'Designing specific tracks tailored to local demands and user groups.',
                features: [
                  'Local demand analysis',
                  'Track-specific layouts',
                  'User-group targeting',
                  'Feature-specific blueprints',
                  'Technical obstacle design',
                  'Progression-based features',
                ],
              },
              meso: {
                title: 'Meso Design',
                desc: 'Seamless integration of bike infrastructure into surrounding parks, recreational areas, or sports complexes.',
                features: [
                  'Park & sports area integration',
                  'Landscape architecture',
                  'Multi-use synergy',
                  'Accessibility & flow',
                  'Aesthetic integration',
                  'Environmental blending',
                ],
              },
              macro: {
                title: 'Macro Design',
                desc: 'Large-scale strategic planning for recreation networks and trail centers to activate regional tourism.',
                features: [
                  'Regional network planning',
                  'Trail center master plans',
                  'Tourism activation strategy',
                  'Economic impact planning',
                  'Long-term sustainability',
                ],
              },
              cta: {
                title: 'Creative Vision',
                subtitle: 'Ready to see your project take shape? Let our designers create a vision that inspires your community.',
                button: 'Start Designing',
              },
            },
            construction: {
              title: 'Construction',
              subtitle: 'Professional trail building with a focus on durability, safety, and flow',
              pumptracks: {
                title: 'Pumptracks',
                desc: 'Professional asphalt pumptracks built for durability and perfect flow.',
                features: [
                  'Asphalt surfacing',
                  'Perfect geometry',
                  'All-weather durability',
                  'Low maintenance',
                  'Multi-user accessibility',
                  'Precision shaping',
                ],
              },
              mtbTrails: {
                title: 'Mountain Bike Trails',
                desc: 'Sustainable trail building that respects the natural environment while providing maximum fun.',
                features: [
                  'Natural terrain blending',
                  'Sustainable drainage',
                  'Erosion control',
                  'Technical trail features',
                  'Flow-trail expertise',
                  'Environmental protection',
                ],
              },
              jumpTracks: {
                title: 'Jump Tracks',
                desc: 'Technical jump lines designed for progression and airtime.',
                features: [
                  'Precision dirt shaping',
                  'Progression-based lines',
                  'Safety-first design',
                  'Technical jump geometry',
                  'Compaction expertise',
                  'Tuning & testing',
                ],
              },
              skillTracks: {
                title: 'Skill Tracks',
                desc: 'Educational tracks with technical obstacles to improve bike handling skills.',
                features: [
                  'Technical obstacles',
                  'Balance features',
                  'Progression zones',
                  'Safe learning environment',
                  'Wooden structures',
                  'Skill-specific challenges',
                ],
              },
              bmxTracks: {
                title: 'BMX Tracks',
                desc: 'Professional race tracks and freestyle parks designed for BMX athletes.',
                features: [
                  'UCI standard geometry',
                  'Starting gate integration',
                  'Pro-section lines',
                  'Technical rhythm sections',
                  'Asphalt or dirt turns',
                  'Race-ready surfacing',
                ],
              },
              eMotoTracks: {
                title: 'E-Moto Tracks',
                desc: 'Specialized tracks designed for electric motocross, focusing on power management, traction, and sustainable trail design.',
                features: [
                  'Sustainable soil stabilization',
                  'Technical climbing sections',
                  'Heavy-duty trail surfacing',
                ],
              },
              cta: {
                title: 'Built to Last',
                subtitle: 'Ready to break ground? Our construction team brings decades of experience to every build.',
                button: 'Build with Us',
              },
            },
            maintenance: {
              title: 'Maintenance',
              subtitle: 'Preserving the quality and safety of your bike infrastructure',
              asphalt: {
                title: 'Asphalt Pumptracks',
                desc: 'Specialized maintenance for asphalt surfaces to ensure long-lasting performance and rider safety.',
                features: [
                  'Crack repair',
                  'Erosion repair',
                  'Safety lines',
                  'Safety inspections',
                  'Surface repair',
                ],
              },
              gravelDirt: {
                title: 'Gravel and Dirt Trails',
                desc: 'Keeping natural surface trails in top shape through expert shaping and erosion management.',
                features: [
                  'Reshaping',
                  'Erosion repair',
                  'Feature inspection and repair',
                  'Signage and Information Panels',
                  'Green Maintenance',
                ],
              },
              green: {
                title: 'Green Maintenance',
                desc: 'Ecological management of the surroundings to preserve visibility and natural aesthetics.',
                features: [
                  'Vegetation control',
                  'Trimming overgrowth',
                  'Invasive species management',
                  'Accessibility of trails',
                ],
              },
              cta: {
                title: 'Protect Your Investment',
                subtitle: 'Regular maintenance extends the lifespan of your infrastructure and ensures maximum safety for users.',
                button: 'Schedule Maintenance',
              },
            },
          },
          privacy: {
            title: "Privacy Policy: A2Trails",
            lastUpdated: "Last Updated: March 12, 2026",
            controller: {
              title: "1. Data Controller",
              text: "The entity responsible for processing your personal data is:",
              company: "Company Name",
              office: "Registered Office",
              cbe: "CBE/KBO Number",
              email: "Contact Email"
            },
            legalBasis: {
              title: "2. Legal Basis for Processing",
              text: "We process personal data only when a valid legal basis exists under Article 6(1) GDPR:",
              contractual: "Contractual Necessity: To provide quotes for MTB trail design, construction, or maintenance.",
              legal: "Legal Obligation: For mandatory social security declarations (e.g., Check-in-at-work / 30bis declaration) or tax reporting.",
              consent: "Consent: When you subscribe to our newsletter or use non-essential cookies.",
              legitimate: "Legitimate Interest: To ensure the security of our website and to communicate with B2B partners."
            },
            categories: {
              title: "3. Categories of Data Collected",
              text: "We collect and process the following data categories:",
              identification: "Identification Data: Name, address, telephone number, and email.",
              professional: "Professional Data: Company name, VAT number, and project location (GPS coordinates for trail sites).",
              technical: "Technical Data: IP address, browser type, and duration of visit (via cookies)."
            },
            retention: {
              title: "4. Retention Periods",
              text: "Data is stored no longer than necessary for the purposes for which it was collected:",
              accounting: "Accounting/Tax Data: Strictly 7 years (statutory Belgian requirement).",
              contractual: "Contractual Documents: 10 years following the end of the contract (to cover 10-year liability for construction works under Articles 1792 and 2270 of the Civil Code).",
              requests: "Contact Requests: 1 year if no contract is concluded."
            },
            sharing: {
              title: "5. Data Sharing and Transfers",
              text: "Data may be shared with:",
              subcontractors: "Subcontractors: Specialized earthmovers or ecologists, strictly under a signed Data Processing Agreement (DPA).",
              authorities: "Public Authorities: RSZ/ONSS for mandatory attendance registration on construction sites.",
              it: "IT Providers: Hosting and cloud services located within the EEA."
            },
            rights: {
              title: "6. Rights of the Data Subject",
              text: "Under Belgian and EU law, you possess the following rights, which we will honor within 30 days of a request:",
              access: "Right of Access: To know what data we hold.",
              rectification: "Right to Rectification: To correct inaccurate data.",
              erasure: "Right to Erasure (\"Right to be Forgotten\"): Subject to legal retention obligations.",
              restriction: "Right to Restriction: To temporarily halt processing.",
              portability: "Right to Data Portability: To receive your data in a structured, machine-readable format."
            },
            security: {
              title: "7. Security Measures",
              text: "We implement technical and organizational measures (encryption, firewalls, access controls) to protect data against unauthorized access, loss, or destruction. On-site project data is restricted to personnel on a \"need-to-know\" basis."
            },
            complaints: {
              title: "8. Complaints",
              text: "If you believe your data is being mishandled, you have the right to lodge a complaint with the Belgian Data Protection Authority (GBA/APD):",
              authority: "Data Protection Authority"
            }
          },
          terms: {
            title: "Terms of Service: A2Trails",
            partnership: {
              title: "1. Our Partnership",
              text: "These Terms of Service (the \"Terms\") define the professional relationship between A2Trails (the \"Company\") and the Client. We build with passion and precision; these terms ensure that the quality and integrity of our work are preserved for the long term."
            },
            intellectualProperty: {
              title: "2. Intellectual Property & Design Integrity",
              text: "Our trail designs are the result of specialized engineering and creative vision. Under Book XI of the Belgian Code of Economic Law, these designs are protected works of authorship.",
              authorizedUse: "Authorized Use: The Client is granted an exclusive license to use and enjoy the trail at the agreed-upon location.",
              protection: "Protection of Work: To maintain the safety and \"DNA\" of our builds, the Client agrees not to replicate, copy, or allow third parties to mimic our technical features or layouts elsewhere without our written consent.",
              modifications: "Modifications: Because our name is attached to the project's reputation, any significant structural changes to the trail must be discussed with us first to ensure the \"moral rights\" and safety standards of the original design are respected."
            },
            warranty: {
              title: "3. Warranty and Maintenance",
              text: "We stand behind the quality of our builds. Our warranty structure is as follows:",
              limited: "3-Year Limited Warranty: The Company provides a three-year warranty against defects in craftsmanship and non-structural components (e.g., specific surfacing issues or minor drainage adjustments), provided the trail is maintained according to our provided Maintenance Manual.",
              structural: "Structural Integrity: In accordance with Articles 1792 and 2270 of the Belgian Civil Code, liability for the fundamental stability of major earthworks and structures remains 10 years by law.",
              exclusions: "Exclusions: This warranty does not cover damage from natural disasters (force majeure), lack of routine maintenance, or unauthorized \"DIY\" modifications by the Client."
            },
            ownership: {
              title: "4. Ownership and Payment",
              retention: "Retention of Title: Per the Law of 11 July 2013, all materials and the finished work remain the legal property of the Company until the final invoice is settled in full.",
              payment: "Payment Terms: We appreciate timely payments. Late payments will incur interest at the statutory rate for commercial transactions, plus a standard recovery fee as permitted under Belgian law."
            },
            confidentiality: {
              title: "5. Confidentiality",
              text: "During the build, we may share proprietary \"trail-building secrets\" or specialized drainage techniques. The Client agrees to treat this technical information as confidential and will not share blueprints or construction methodologies with competing firms."
            },
            dispute: {
              title: "6. Dispute Resolution",
              text: "We prefer a handshake over a courtroom. Should an issue arise, both parties agree to attempt formal mediation. If a resolution cannot be reached, the courts of the Company’s registered office in Belgium shall have exclusive jurisdiction."
            }
          },
        },
      },
    },
  });

export default i18n;
