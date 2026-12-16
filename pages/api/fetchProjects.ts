import type { NextApiRequest, NextApiResponse } from "next";
import { sanityClient } from "../../sanity";
import { projectsQuery } from "../../utils/queries";
import { Project } from "../../typings";

type Data = {
  projects: Project[];
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const projects: Project[] = await sanityClient.fetch(projectsQuery);
  res.status(200).json({ projects });
}
