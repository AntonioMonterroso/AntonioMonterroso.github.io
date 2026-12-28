import { basePath } from "@/lib/site";

export type SiteImage = { src: string; width: number; height: number };

export const bocetoAcuarela: SiteImage = { src: basePath + "/images/boceto-acuarela.webp", width: 1200, height: 800 };
export const escritorioResponsive: SiteImage = { src: basePath + "/images/escritorio-responsive.webp", width: 1100, height: 852 };
export const laptopEntrega: SiteImage = { src: basePath + "/images/laptop-entrega.webp", width: 800, height: 1200 };
export const sistemasIsometrico: SiteImage = { src: basePath + "/images/sistemas-isometrico.webp", width: 1200, height: 700 };

export const atitlanMuelle = {
  src: basePath + "/images/atitlan-muelle.webp",
  mobile: basePath + "/images/atitlan-muelle-m.webp",
  thumb: basePath + "/images/atitlan-muelle-sm.webp",
  width: 2400,
  height: 1800,
};
