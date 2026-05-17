import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", title: "Site Title" }),
    defineField({ name: "description", type: "text", title: "Site Description" }),
    defineField({ name: "logo", type: "image", title: "Logo" }),
  ],
});

export const announcements = defineType({
  name: "announcements",
  title: "Announcements",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", title: "Title" }),
    defineField({ name: "content", type: "text", title: "Content" }),
    defineField({ name: "date", type: "date", title: "Date" }),
  ],
});
