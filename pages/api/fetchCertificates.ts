import type { NextApiRequest, NextApiResponse } from "next";
import { sanityClient } from "../../sanity";
import { certificatesQuery } from "../../utils/queries";
import { Certificate } from "../../typings";

type Data = {
    certificates: Certificate[];
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const certificates: Certificate[] = await sanityClient.fetch(certificatesQuery);
  res.status(200).json({ certificates });
}
