import { ProjectCardProps } from "@components/components/ProjectList";

export const projects: ProjectCardProps[] = [
  {
    title: "Legends of Runeterra Expedition Assistant",
    description:
      "Desktop application, built for a hackathon, that helps players draft decks in the digital trading card game Legends of Runeterra.",
    image: "./LoRExpeditionAssistantCropped.png",
    technologies: ["logos:javascript", "logos:electron", "logos:react"],
    codeUrl:
      "https://github.com/Saltwater-Giants/Legends-of-Runeterra-Expedition-Assistant",
  },
  {
    title: "Ludum Dare 38 Game Jam",
    description:
      "Wave shooter built in Unity in 72 hours for the Ludum Dare 38 Game Jam.",
    image: "./LudumDare38.png",
    technologies: ["mdi:unity"],
    url: "https://ldjam.com/events/ludum-dare/38/yet-another-zombie-wave-shooter",
    codeUrl: "https://bitbucket.org/krombopulostrigger/ld38/src/master/",
  },
  {
    title: "Wedding Website",
    description:
      "Wedding website built from scratch using a MERN stack and deployed on AWS. The site includes a passphrase-protected RSVP feature managed through a hidden admin panel, as well as guest support chat and song requests.",
    image: "./wedding-website.png",
    technologies: [
      "logos:javascript",
      "logos:react",
      "vscode-icons:file-type-mongo",
    ],
    codeUrl: "https://github.com/jacobbrown0192/weddingapp",
  },
];
