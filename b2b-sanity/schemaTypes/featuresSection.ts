import { defineType, defineField } from "sanity";

export const featuresSection = defineType({
  name: "featuresSection",
  title: "Why Choose Us",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
    }),
    defineField({
      name: "subtitle",
      title: "Section Subtitle",
      type: "text",
    }),
    defineField({
      name: "features",
      title: "Features List",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "icon", type: "string", title: "Icon (Emoji)" },
            { name: "title", type: "string", title: "Title" },
            { name: "description", type: "text", title: "Description" },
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
