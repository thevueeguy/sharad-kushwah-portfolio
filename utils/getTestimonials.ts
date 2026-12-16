import { sanityClient } from "../sanity";
import { Testimonial } from "../typings";
import { testimonialsQuery } from "./queries";

// Runs at build time (getStaticProps), so it asks Sanity directly rather
// than calling this site's own /api route over the network.
export const getTestimonials = async (): Promise<Testimonial[]> => {
  return sanityClient.fetch<Testimonial[]>(testimonialsQuery);
};
