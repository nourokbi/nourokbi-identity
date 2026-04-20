import arcadeShelfPreview from "../assets/projects/arcadeshelf.png";
import cipPreview from "../assets/projects/CIP.png";
import floodsInsightsPreview from "../assets/projects/floods insghits.png";
import habitCirclePreview from "../assets/projects/habitcircle.png";
import ipTrackerPreview from "../assets/projects/ip tracker.png";
import populationDashboardPreview from "../assets/projects/pop dash.png";

export const PROJECTS = [
  {
    id: 1,
    title: "Habit Circle",
    tagline: "Build better habits, together.",
    story:
      "Most habit-tracking apps are a solo experience — you set a goal, you forget it, and nobody notices. Habit Circle was born from a different idea: what if accountability felt less like pressure and more like belonging? The app lets people form circles with friends, share daily habits, and quietly cheer each other on. The challenge was designing a system where members could only see habits that were explicitly shared within their circle, which required careful server-side authorization logic rather than relying on the frontend to hide things. Building the Google OAuth flow alongside email/password auth also meant thinking hard about identity — the same person shouldn't accidentally end up with two accounts just because they switched sign-in methods.",
    tech: [
      "ASP.NET Core",
      "Entity Framework Core",
      "PostgreSQL",
      "JWT",
      "React",
      "Context API",
      "Axios",
    ],
    image: habitCirclePreview,
    live: null,
    github: "https://github.com/nourokbi/habit-circle-dotnet-react",
  },
  {
    id: 2,
    title: "ArcadeShelf",
    tagline: "Your game collection, organized.",
    story:
      "ArcadeShelf started as a simple question: why is it so hard to keep track of the games you own, want to play, or have already finished? The answer turned out to be a clean full-stack app built on ASP.NET Core Minimal APIs — a deliberate choice to keep the backend lean and fast rather than reaching for a heavier framework. The frontend went through two design iterations: a table view for power users who want to scan everything at once, and a card view for those who prefer a more visual browsing experience. One subtle but satisfying detail was persisting the user's view preference in local storage so the shelf always opens exactly how you left it.",
    tech: [
      "ASP.NET Core",
      "Entity Framework Core",
      "SQLite",
      "React",
      "TypeScript",
    ],
    image: arcadeShelfPreview,
    live: null,
    github:
      "https://github.com/nourokbi/game-store-app-asp.net-react-fullstack",
  },
  {
    id: 3,
    title: "Floods Insights",
    tagline: "Making flood data human-readable.",
    story:
      "Raw geospatial data is intimidating — coordinates, timestamps, and severity numbers that mean nothing until you put them on a map and add some context. Floods Insights was built to turn that data into a dashboard that anyone could actually understand. The interesting engineering challenge here was pulling from multiple APIs simultaneously and reconciling their different data formats into a unified, coherent visualization. Real-time updates meant the map needed to redraw efficiently without flickering, and the export feature required carefully thinking about what format would be most useful to the people actually responding to floods — not just the ones building the tool.",
    tech: [
      "React",
      "JavaScript",
      "Chart.js",
      "Node.js",
      "Express.js",
      "Leaflet.js",
    ],
    image: floodsInsightsPreview,
    live: "https://floods-insights.vercel.app/",
    github: "https://github.com/nourokbi/Floods_Insights",
  },
  {
    id: 4,
    title: "UN Climate Adaptation Platform",
    tagline: "Geospatial data for climate action.",
    story:
      "This project came with a unique set of constraints: the audience wasn't just developers or data analysts — it included policymakers, field workers, and NGO staff who needed to interpret complex climate adaptation data quickly and confidently. That shaped every decision, from choosing a high-contrast color scheme that works in bright sunlight to building map controls that are forgiving of imprecise clicks. The geospatial layer system needed to be modular enough that new data sources could be added without rewiring the whole UI. Accessibility wasn't an afterthought here — it was a core requirement from the start.",
    tech: ["React", "Leaflet.js", "HeroUI", "TypeScript", "Firebase"],
    image: cipPreview,
    live: null,
    github: "https://github.com/nourokbi/Graduation-Project",
  },
  {
    id: 5,
    title: "IP Address Tracker",
    tagline: "Where in the world is that IP?",
    story:
      "Sometimes the best projects are the ones that sound simple but reveal unexpected depth. Tracking an IP address on a map is straightforward — until you start handling edge cases: What happens when the user types something that isn't an IP? What if the geolocation API returns coordinates in the ocean? What if the API rate-limits mid-session? Building this app was an exercise in defensive programming — writing code that assumes things will go wrong and handles them gracefully rather than crashing or showing a blank screen. The result is a small app that feels remarkably solid for its size.",
    tech: ["React", "Leaflet.js", "JavaScript"],
    image: ipTrackerPreview,
    live: "https://ip-tracker-two-theta.vercel.app/",
    github: "https://github.com/nourokbi/IP-Tracker",
  },
  {
    id: 6,
    title: "World Population Dashboard",
    tagline: "Explore global population trends.",
    story:
      "It started out of pure curiosity: how fast is the world really growing, and what does that growth look like when you zoom in by country or region? World Population Dashboard turns that question into something you can explore — a clean, responsive interface that lets you move through years, compare trends, and immediately see what’s changing. The most interesting part wasn’t just plotting numbers, but making them feel meaningful: calculating growth rates, highlighting the biggest shifts, and keeping the charts and map in sync as the user navigates. The result is a dashboard that’s simple to use, but still rich enough to answer “why does this place look different?” within a few clicks.",
    tech: ["React", "ArcGIS SDK", "Chart.js"],
    image: populationDashboardPreview,
    live: "https://population-dashboard-xi.vercel.app/",
    github: "https://github.com/nourokbi/Population_Dashboard_ESRI_JS_API",
  },
];
