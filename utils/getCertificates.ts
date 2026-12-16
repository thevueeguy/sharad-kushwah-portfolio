import { sanityClient } from "../sanity";
import { Certificate } from "../typings";
import { certificatesQuery } from "./queries";

// Runs at build time (getStaticProps), so it asks Sanity directly rather
// than calling this site's own /api route over the network.
export const getCertificates = async (): Promise<Certificate[]> => {
  return sanityClient.fetch<Certificate[]>(certificatesQuery);
};
