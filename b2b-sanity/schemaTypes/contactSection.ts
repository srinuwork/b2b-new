import { defineType, defineField } from "sanity";

export const contactSection = defineType({
  name: "contactSection",
  title: "Contact Section",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
      initialValue: "Get in Touch",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
    }),
    defineField({
      name: "phone",
      title: "Phone",
      type: "string",
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "text",
    }),
    defineField({
      name: "workingHours",
      title: "Working Hours",
      type: "string",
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
