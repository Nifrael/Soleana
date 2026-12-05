import type { ImageMetadata } from "astro";
import type { NomIcone } from "../components/ui/Icone.astro";
import soinImage from "../assets/images/Soleana.jpg";
import soinsImage from "../assets/images/Soins-Soleana.jpg";
import { reservation, bonCadeau } from "./navigation.js";

type Visuel = { image: ImageMetadata; alt: string; lieu: string };

type Bouton = { href: string; texte: string; icone: NomIcone };

type Actualite = {
  categorie: string;
  icone: NomIcone;
  title: string;
  description: string;
  isNew: boolean;
  visuel: Visuel;
  boutons: Bouton[];
};

export const newsData: Actualite[] = [
  {
    categorie: "Idée cadeau",
    icone: "cadeau",
    title: "Offrez un moment de douceur à un proche",
    description:
      "Faites plaisir avec un bon cadeau L'Instant Soleana, à commander en ligne en quelques clics.",
    isNew: true,
    visuel: {
      image: soinsImage,
      alt: "Bougies allumées, serviette roulée et diffuseur de parfum",
      lieu: "Le Soler",
    },
    boutons: [{ href: bonCadeau.href, texte: "Offrir", icone: "cadeau" }],
  },
  {
    categorie: "Réservation en ligne",
    icone: "calendrier",
    title: "Réservez votre soin sur Planity",
    description:
      "Choisissez votre prestation et le créneau qui vous convient, directement en ligne, à toute heure.",
    isNew: true,
    visuel: {
      image: soinImage,
      alt: "Table de massage préparée dans la cabine de soin",
      lieu: "Le Soler",
    },
    boutons: [
      { href: reservation.href, texte: "Réserver", icone: "calendrier" },
    ],
  },
];
