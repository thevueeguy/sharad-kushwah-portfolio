import { sanityClient } from "../sanity";
import { Skill } from "../typings";
import { skillsQuery } from "./queries";

// Runs at build time (getStaticProps), so it asks Sanity directly rather
// than calling this site's own /api route over the network.
export const getSkills = async (): Promise<Skill[]> => {
  return sanityClient.fetch<Skill[]>(skillsQuery);
};
