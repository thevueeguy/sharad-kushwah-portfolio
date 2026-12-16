import { groq } from "next-sanity";

// One home for the GROQ queries, shared by the build (utils/get*.ts)
// and the /api/fetch* routes.
export const certificatesQuery = groq`
    *[_type == "certificate"]
`;

export const experiencesQuery = groq`
    *[_type == "experience"] {
      ...,
      technologies[]->
    }
`;

export const pageInfoQuery = groq`
    *[_type == "pageInfo"][0]
`;

export const projectsQuery = groq`
    *[_type == "project"] {
      ...,
      technologies[] ->
    }
`;

export const skillsQuery = groq`
    *[_type == "skill"]
`;

export const socialsQuery = groq`
    *[_type == "social"]
`;

export const testimonialsQuery = groq`
    *[_type == "testimonial"]
`;
