import { defineType, defineField } from "sanity";

export const heroSection = defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "document",
  fields: [
    defineField({
      name: "announcement",
      title: "Announcement",
      type: "object",
      fields: [
        { name: "text", type: "string", title: "Text" },
        { name: "link", type: "string", title: "Link" },
      ],
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
    }),
    defineField({
      name: "subtitles",
      title: "Subtitles",
      description: "Up to 4 subtitles that appear under the main heading",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: "stats",
      title: "Statistics",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string", title: "Label" },
            { name: "value", type: "string", title: "Value" },
          ],
        },
      ],
    }),
    defineField({
      name: "order",
      title: "Display Order",
      description: "0 for top, 1 for second, etc.",
      type: "number",
      initialValue: 0,
    }),
  ],
});
