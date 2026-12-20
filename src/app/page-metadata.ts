import type { Metadata } from "next";

export function pageMetadata(title: string): Metadata {
  return { title };
}

export function sectionMetadata(title: string): Metadata {
  return {
    title: {
      default: title,
      template: "%s | Candiq",
    },
  };
}
