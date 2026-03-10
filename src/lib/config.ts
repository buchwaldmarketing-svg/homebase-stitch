// White-label config — all values come from environment variables.
// To onboard a new realtor: create a new Vercel project from this same repo,
// set these env vars in the Vercel dashboard, and deploy. That's it.
// The ?? fallbacks are Cathy's values so local dev always works.

export const config = {
  agentName:      process.env.NEXT_PUBLIC_AGENT_NAME      ?? "Cathy Kounas",
  agentFirstName: process.env.NEXT_PUBLIC_AGENT_FIRSTNAME ?? "Cathy",
  agentTitle:     process.env.NEXT_PUBLIC_AGENT_TITLE     ?? "Real Estate Agent",
  brokerage:      process.env.NEXT_PUBLIC_BROKERAGE       ?? "Century 21",
  agentPhoto:     process.env.NEXT_PUBLIC_AGENT_PHOTO     ?? "/cathy.jpg",
  agentPhone:     process.env.NEXT_PUBLIC_AGENT_PHONE     ?? "(214) 555-0192",
  agentEmail:     process.env.NEXT_PUBLIC_AGENT_EMAIL     ?? "cathy@c21.com",
  primaryColor:   process.env.NEXT_PUBLIC_PRIMARY_COLOR   ?? "#1B5E40",
  primaryLight:   process.env.NEXT_PUBLIC_PRIMARY_LIGHT   ?? "#EEF7F2",
  primaryDark:    process.env.NEXT_PUBLIC_PRIMARY_DARK    ?? "#0D3B27",
  appName:        process.env.NEXT_PUBLIC_APP_NAME        ?? "HomeBase",
  tagline:        process.env.NEXT_PUBLIC_TAGLINE         ?? "Your personal home search guide.",
  city:           process.env.NEXT_PUBLIC_CITY            ?? "Dallas–Fort Worth",
}
