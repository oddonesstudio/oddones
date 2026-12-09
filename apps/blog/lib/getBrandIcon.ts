import { GitHubIcon, LinkedInIcon } from "@oddones/ui";

export function getBrandIcon(href: string) {
  try {
    const hostname = new URL(href).hostname.replace(/^www\./, "");

    switch (hostname) {
      case "github.com":
        return GitHubIcon;
      case "linkedin.com":
        return LinkedInIcon;
      default:
        return undefined;
    }
  } catch {
    return undefined;
  }
}
