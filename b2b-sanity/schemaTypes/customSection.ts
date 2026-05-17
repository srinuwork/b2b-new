import { defineType, defineField } from "sanity";

export const customSection = defineType({
  name: "customSection",
  title: "Customized Sections",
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
      type: "string",
    }),
    defineField({
      name: "content",
      title: "Content / Description",
      type: "text",
    }),
    defineField({
      name: "image",
      title: "Section Image",
      type: "image",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Controls the order of these sections (e.g. 1, 2, 3)",
    }),
  ],
});
