import { defineType, defineField } from "sanity";

export const testimonialsSection = defineType({
  name: "testimonialsSection",
  title: "Testimonials Section",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
      initialValue: "Client Stories",
    }),
    defineField({
      name: "list",
      title: "Testimonials",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "name", type: "string", title: "Name" },
            { name: "role", type: "string", title: "Role" },
            { name: "feedback", type: "text", title: "Feedback" },
            { name: "avatar", type: "image", title: "Avatar" },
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
