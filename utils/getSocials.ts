import { sanityClient } from "../sanity";
import { Social } from "../typings";
import { socialsQuery } from "./queries";

// Runs at build time (getStaticProps), so it asks Sanity directly rather
// than calling this site's own /api route over the network.
export const getSocials = async (): Promise<Social[]> => {
  return sanityClient.fetch<Social[]>(socialsQuery);
};
