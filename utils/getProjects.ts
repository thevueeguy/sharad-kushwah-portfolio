import { sanityClient } from "../sanity";
import { Project } from "../typings";
import { projectsQuery } from "./queries";

// Runs at build time (getStaticProps), so it asks Sanity directly rather
// than calling this site's own /api route over the network.
export const getProjects = async (): Promise<Project[]> => {
  return sanityClient.fetch<Project[]>(projectsQuery);
};
