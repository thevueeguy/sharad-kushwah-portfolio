import type { NextApiRequest, NextApiResponse } from "next";
import { sanityClient } from "../../sanity";
import { experiencesQuery } from "../../utils/queries";
import { Experience } from "../../typings";

type Data = {
  experiences: Experience[];
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const experiences: Experience[] = await sanityClient.fetch(experiencesQuery);
  res.status(200).json({ experiences });
}
