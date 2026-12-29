export const projects = [
  {
    id: 1,
    slug: "alisio",
    title: "ALISIO",
    year: "2026",
    summary: "What is on in Tenerife, straight from the people who organise it. Ask in plain Spanish and it can only answer with real events.",
    description: "What is on in Tenerife, imported from the people who organise it. Agenda, calendar and map, search in plain Spanish that can only answer with real events, and artwork generated for each one. Started as a two person final project, since rebuilt on my own.",
    url: "https://alisio.mariohernandezdev.com",
    github: "https://github.com/mariomhz/micultura-frontend",
    backend: "https://github.com/mariomhz/micultura-backend",
    image: "/portraits/gradient6.avif",
    screenshot: "/projects/alisio-screenshot.webp",
    screenshotWidth: 1800,
    screenshotHeight: 2160,
    tags: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "Gemini API", "WebGL"],
    role: "Two person final project, then solo. The backend, the real events and the redesign are mine.",
    caseStudy: {
      intro:
        "One place to see what is on in Tenerife, taken straight from the people who organise it. It started as MiCultura, a final project built in a pair. I have since given it real events, a new name and a new design.",
      sections: [
        {
          heading: "From invented events to real ones",
          body: [
            "The version we handed in had a flaw no feature could hide: the events were made up. You could search them and save them, but you could not go to any of them.",
            "Now the API reads three official sources: the Auditorio de Tenerife, TEA and the sports calendar of the Cabildo. If an event disappears from its source, it was probably cancelled, so it gets hidden. If more than half of a source disappears at once, their page probably changed, so the importer keeps what it has and logs a warning.",
          ],
        },
        {
          heading: "A name and a look of its own",
          body: [
            "MiCultura sounded like coursework and looked like it too. Alisio is the trade wind that shapes the weather of these islands, and it gave the design somewhere to start.",
            "The venues own their photographs, so I did not use them. A small WebGL shader draws a field of colour for each event instead: the category sets the palette, the event sets the shape, and the same event always gets the same picture.",
          ],
        },
        {
          heading: "Search that cannot invent events",
          body: [
            "You can ask for things the way you would say them. Algo gratis este finde. Teatro barato en La Laguna.",
            "Gemini receives the list of upcoming events and returns only ids and one sentence explaining the choice. The events themselves are read back out of the database, so an id the model made up matches nothing and disappears. The model is allowed to choose. It is not allowed to author.",
          ],
        },
        {
          heading: "Auth was the part worth getting right",
          body: [
            "Access tokens last fifteen minutes. Refresh tokens are stored only as a SHA-256 hash, change every time they are used and are revoked on logout, so losing one piece does not hand over the account.",
          ],
        },
        {
          heading: "Surviving free hosting",
          body: [
            "Months after we handed it in, the demo went empty. The free database had expired, and behind that was a second bug: the seeded events had fixed dates, so almost all of them had quietly aged into the past.",
            "The server also sleeps when nobody is using it. While it wakes, the site shows the last catalogue it really received, and says so. Saving still fails loudly, because pretending it worked would be a worse lie than showing slightly old data.",
          ],
        },
        {
          heading: "What’s next",
          body: [
            "More sources: the town halls, the smaller venues and the fiestas, which are the hardest to find out about. And a proper migration tool in place of Hibernate's ddl-auto.",
          ],
        },
      ],
    },
  },

  {
    id: 2,
    slug: "musica-brasileira",
    title: "MÚSICA BRASILEIRA",
    year: "2026",
    summary: "A map of Brazilian music for people who don't know it yet. Pick a state, meet its genres, play the rhythm, then listen to the records.",
    description: "Para quem não conhece a música brasileira: 40 genres placed on the states they come from, each with its history, its instruments, a rhythm you can play and change, and 844 albums to listen to. In Portuguese first, with an English version. Written in plain HTML, CSS and JavaScript, with no framework and no build step.",
    url: "https://musicabrasileira.mariohernandezdev.com",
    image: "/portraits/musica-brasileira.webp",
    screenshot: "/projects/musica-brasileira-screenshot.webp",
    screenshotWidth: 1800,
    screenshotHeight: 1125,
    tags: ["JavaScript", "CSS", "Web Audio API", "View Transitions", "SVG"],
    role: "Solo project",
    caseStudy: {
      intro:
        "Brazil is my country, even if my passports are Spanish and Italian, and I wanted a way to hand its music to someone who has never heard it. So this is a map, where every state opens onto its own music. Its full name is Para quem não conhece a música brasileira, for those who don't know Brazilian music.",
      sections: [
        {
          heading: "The map is the menu",
          body: [
            "A list of forty genres means nothing if you have never heard of them. A place does. So you start from the map: choose Pará and you get carimbó, guitarrada and tecnobrega, choose Bahia and you get samba de roda and ijexá. Genres that belong to few states come first, because they say the most about where you are.",
            "The outlines come from IBGE, the Brazilian statistics office, drawn as plain SVG links. That means the map works with a keyboard, and there is a normal dropdown beside it for the states that are too small to tap.",
          ],
        },
        {
          heading: "A rhythm you can take apart",
          body: [
            "Reading that ijexá is played on an agogô does not tell you what it feels like. More than half of the genre pages have a sixteen step sequencer with one row per instrument. You can play it, slow it down and switch any beat on or off.",
            "There are no audio files. Every drum is built from oscillators and filtered noise with the Web Audio API, and the notes are queued slightly ahead of time so the beat stays steady even when the page is busy. The rhythms are simplified versions, and the page says so.",
          ],
        },
        {
          heading: "Flat pictures into record sleeves",
          body: [
            "The album covers looked like thumbnails, not like records. Now each one has worn edges, creases, scuffs and print grain, laid over the picture with CSS blend modes. I generated the textures with a small script, in four versions so that neighbours never match. The cover under your mouse leans towards it and catches the light.",
            "The first version of the grain went on the page background too, and it looked like mould. It is still there, just turned down until you only notice it if you look.",
            "Opening a genre from the home page uses the View Transitions API: the cover flies from the list to the top of the next page. Browsers without it simply change page.",
          ],
        },
        {
          heading: "Designs that went in the bin",
          body: [
            "It went through several looks before this one: a clean white one, kraft paper with cut out letters, terracotta with line drawings of instruments. The last one was completely wrong, because Brazil is not brown. Green leads now, with yellow and a little blue, and the covers replaced the drawings.",
          ],
        },
        {
          heading: "Being careful with the facts",
          body: [
            "This is my country's music, so a confident mistake is worse than a gap. Album years only appear when Wikidata or MusicBrainz agrees with them, which removed almost half of the ones I had. The site also asks anyone who spots an error to write to me.",
            "The covers belong to their artists and labels. One setting turns them all into plain coloured blocks with the title, and the layout still holds.",
          ],
        },
        {
          heading: "What’s next",
          body: [
            "Having people who play these rhythms correct them, and linking to each exact album instead of a Spotify search.",
          ],
        },
      ],
    },
  },

  {
    id: 3,
    slug: "mosir",
    title: "MOSIR",
    year: "2026",
    summary: "A globe of the languages I speak, marked on the cities they come from and lit by the real position of the sun.",
    description: "A globe you can turn to see the world the way I read it: the nine languages I speak or am learning, marked on the cities they actually come from. Natural Earth GeoJSON rasterised into textures as the page loads, country hover through a hidden colour map, and lighting that follows the real position of the sun.",
    url: "https://mariomhz.github.io/mosir/",
    github: "https://github.com/mariomhz/mosir",
    image: "/portraits/gradient1.avif",
    screenshot: "/projects/mosir-screenshot.webp",
    screenshotWidth: 1600,
    screenshotHeight: 1767,
    tags: ["Three.js", "JavaScript", "WebGL", "HTML"],
    role: "Solo project",
    caseStudy: {
      intro:
        "I did not want my languages to be a line at the bottom of a CV. A list tells you a number. It does not tell you that each of these languages is attached to a place, and that the places are the point. So I built a globe you can turn, with the world marked the way I actually see it.",
      sections: [
        {
          heading: "The idea",
          body: [
            "What I wanted to show with this project is how our planet feels to me: a world where certain places have a part of themselves within me. This is not a list of countries I have visited but rather a representation of the countries that reach me, and are a part of who I am because I speak the language they think in. This globe is my way of showing my love for coding and languages in a single project.",
          ],
        },
        {
          heading: "The markers are not random",
          body: [
            "The markers aren't at random locations, each one of them is the specific place that language actually entered my life. This globe is a portrait, not a dataset of random languages and places. I mention a little of my relationship with each language in each marker, which you can see by clicking on them.",
          ],
        },
        {
          heading: "How it works",
          body: [
            "The first version drew the continents as line segments on an empty sphere, which read as a wireframe ball more than a planet. The same Natural Earth GeoJSON now gets rasterised into an equirectangular texture while the page loads: ocean first, then filled land, then coastlines and borders stroked over the top. One pass produces three canvases, a colour map for the surface, a black and white land mask that raises the continents slightly, and a hidden map where every country is painted its own unique colour.",
            "GeoJSON gives you longitude and latitude in degrees, and Three.js wants x, y and z, so every coordinate goes through a spherical conversion before it becomes a point in the scene. The markers use that same conversion, which is what lets me place them by real lat and long instead of guessing.",
            "That hidden colour map is how hovering works. Instead of building a mesh for every country and testing all of them, I raycast the sphere once, turn the point I hit back into latitude and longitude, and read a single pixel out of the map. The colour decodes to a country index, which gives me the name. It costs the same whether there are ten countries or two hundred.",
          ],
        },
        {
          heading: "The bug that deleted three continents",
          body: [
            "Filling the shapes broke the map the first time I tried it. Any country crossing the antimeridian arrives with its longitude jumping from +179 to -179, and drawn as a straight line that smears all the way back across the world. My first fix was to skip the shapes that did it, which quietly deleted Africa, Europe and Asia, because they are one connected outline spanning more than half the planet.",
            "What actually works is carrying an offset along the outline so it never jumps, then drawing it three times, once shifted west and once east, so whatever runs off one edge comes back on the other. I only caught it because I rendered the flat texture out to a file and looked at it, which is now the first thing I do when something on the sphere looks wrong.",
          ],
        },
        {
          heading: "Lighting it with the real sun",
          body: [
            "There is no fixed light in the scene. The code works out the subsolar point, the one place on Earth where the sun is directly overhead at that exact moment, and points the light there. Open the globe at night and Europe is dark while the Pacific is in full daylight.",
            "It comes down to about twenty lines of astronomy: the sun's position along the ecliptic, converted into equatorial coordinates, then Greenwich sidereal time subtracted, which is the step that turns a position in the sky into a position over a rotating Earth. That subtraction is also what makes solar noon land at real solar noon instead of clock noon. I checked it against the solstices before I trusted it, and it gives 23.44 degrees north in June and 23.44 south in December, which is exactly the tilt of the Earth.",
            "The light hangs off the globe rather than the scene, so the lit half stays over the countries that are really in daylight however you turn it. The glow around the rim follows the same direction, fading on the night side and warming to orange where it crosses the terminator. That rim is the one piece of GLSL in the project, a fresnel term that rises to full strength where the surface turns away from the camera, which is exactly the edge you see.",
          ],
        },
        {
          heading: "What’s next",
          body: [
            "I plan on adding city lights for the areas that are in nighttime, so the dark half of the globe shows where people actually are instead of going flat black.",
          ],
        },
      ],
    },
  },
  {
    id: 4,
    slug: "skyabove",
    title: "SKYABOVE",
    year: "2026",
    summary: "Live air traffic on a map you can move around, built to keep working when the data source does not.",
    description: "Flight dashboard with a Next.js API route proxying AviationStack so the API key never reaches the browser. Adds a 30-minute in-memory cache, per-IP rate limiting with 429 responses, and a stale-cache fallback that keeps serving data when the upstream API fails. Fully typed response contracts, GSAP stat transitions.",
    url: "https://skyabove-dashboard.vercel.app",
    github: "https://github.com/mariomhz/skyabove",
    image: "/portraits/gradient2.avif",
    screenshot: "/projects/skyabove-screenshot.webp",
    screenshotWidth: 1600,
    screenshotHeight: 832,
    tags: ["Next.js", "TypeScript", "REST API", "Caching", "Rate Limiting", "GSAP"],
    role: "Solo project",
    caseStudy: {
      intro:
        "A dashboard of live air traffic, built on a third party API I do not control and cannot afford to hammer. Most of the interesting work is not the UI, it is everything that keeps the page useful when the API is slow, rate limited, or down.",
      sections: [
        {
          heading: "The idea",
          body: [
            "I wanted to build something that ran on real data instead of numbers I made up, because a project stops being an exercise the moment something outside your control can break it. Anything with a live API behind it will have a bad day eventually, and that is the part I actually wanted to learn: not how to fetch data, which is easy, but what the page should do when fetching fails.",
          ],
        },
        {
          heading: "The problem",
          body: [
            "AviationStack needs an API key. The moment you call it from the browser, that key is in the network tab and anyone can spend your quota. So the request has to happen on the server.",
            "That solves the key but creates the real constraint: a free plan gives you a small number of calls, and every visitor refreshing the page burns them. One person with the dev console open can exhaust a month of quota in an afternoon. The dashboard had to work for visitors without letting visitors destroy it.",
          ],
        },
        {
          heading: "The decisions",
          decisions: [
            {
              title: "Proxy through a route handler",
              body: "app/api/flights/route.ts calls AviationStack server side and returns only the computed stats. The key lives in an environment variable and never reaches the client. The browser talks to my API, not theirs.",
            },
            {
              title: "Cache in memory for 30 minutes",
              body: "Flight aggregates do not change meaningfully minute to minute, so half an hour of staleness costs nothing and cuts upstream calls by orders of magnitude. I used a module level variable rather than Redis because the app runs as one instance, and adding infrastructure for a single cached object would have been ceremony, not engineering.",
            },
            {
              title: "Rate limit per IP",
              body: "Twenty requests a minute per IP, tracked in a Map, with old timestamps swept every five minutes so it does not grow forever. Over the limit gets a 429 with a Retry-After header rather than a silent failure, because a client that knows when to come back is better than one that keeps retrying.",
            },
            {
              title: "Serve stale data when upstream dies",
              body: "This is the part I am most pleased with. If AviationStack fails and I have anything cached, the endpoint returns that instead of an error, flagged with stale: true so the client knows. A slightly old dashboard is far more useful than an error page. Only when there is nothing cached at all does it return a 502.",
            },
          ],
        },
        {
          heading: "Types as a contract",
          body: [
            "The AviationStack response is fully typed, down to the nullable fields: delay can be null, the live block can be null, flight_status is a union of six specific strings. Writing those out was tedious and it is the reason the transform code has no defensive guesswork in it. The compiler knows which fields can go missing, so I do not have to remember.",
          ],
        },
        {
          heading: "What’s next",
          body: [
            "The cache lives in memory on a single instance, which is fine now and would fall apart the moment it ran on two, so moving it somewhere shared is the first thing I would do if this ever had real traffic. I also want to persist it, so a cold start does not begin with nothing and leave the first visitor with no fallback if the API happens to be having a bad day.",
            "Beyond that I want to do more with the data I am already fetching. There is enough in the response to show delays and routes properly, and right now I am only using a fraction of it.",
          ],
        },
      ],
    },
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}
