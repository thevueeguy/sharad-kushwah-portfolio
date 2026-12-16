import type { NextApiRequest, NextApiResponse } from "next";
import { sanityClient } from "../../sanity";
import { pageInfoQuery } from "../../utils/queries";
import { PageInfo } from "../../typings";

type Data = {
  pageInfo: PageInfo;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const pageInfo: PageInfo = await sanityClient.fetch(pageInfoQuery);
  res.status(200).json({ pageInfo });
}
