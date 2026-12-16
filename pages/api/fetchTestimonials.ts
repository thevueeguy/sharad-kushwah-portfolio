import type { NextApiRequest, NextApiResponse } from "next";
import { sanityClient } from "../../sanity";
import { testimonialsQuery } from "../../utils/queries";
import { Testimonial } from "../../typings";

type Data = {
    testimonials: Testimonial[];
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const testimonials: Testimonial[] = await sanityClient.fetch(testimonialsQuery);
  res.status(200).json({ testimonials });
}
