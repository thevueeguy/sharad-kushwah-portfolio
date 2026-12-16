import { sanityClient } from "../sanity";
import { Experience } from "../typings";
import { experiencesQuery } from "./queries";

// Runs at build time (getStaticProps), so it asks Sanity directly rather
// than calling this site's own /api route over the network.
export const getExperiences = async (): Promise<Experience[]> => {
  return sanityClient.fetch<Experience[]>(experiencesQuery);
};
