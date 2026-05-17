const { createClient } = require('next-sanity');

const client = createClient({
  projectId: "d9youdqp",
  dataset: "production",
  apiVersion: "2026-01-01",
  useCdn: false,
});

async function test() {
  const query = `{
    "heroes": *[_type == "heroSection"] | order(_createdAt asc),
    "features": *[_type == "featuresSection"] | order(_createdAt asc),
    "testimonials": *[_type == "testimonialsSection"] | order(_createdAt asc),
    "contact": *[_type == "contactSection"] | order(_createdAt asc),
    "custom": *[_type == "customSection"] | order(order asc)
  }`;
  const data = await client.fetch(query);
  console.log("Heroes count:", data.heroes.length);
  console.log("Features count:", data.features.length);
  console.log("Heroes:", data.heroes.map(h => h.heading));
  console.log("Features:", data.features.map(f => f.title));
}

test();
