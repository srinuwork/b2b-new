import { defineField, defineType } from "sanity";

export const orderType = defineType({
  name: "order",
  title: "Orders",
  type: "document",

  fields: [
    defineField({
      name: "customerName",
      title: "Customer Name",
      type: "string",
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
      name: "totalAmount",
      title: "Total Amount",
      type: "number",
    }),

    defineField({
      name: "status",
      title: "Status",
      type: "string",

      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Completed", value: "completed" },
          { title: "Cancelled", value: "cancelled" },
        ],
      },

      initialValue: "pending",
    }),

    defineField({
      name: "items",
      title: "Order Items",
      type: "array",

      of: [
        {
          type: "object",

          fields: [
            {
              name: "productName",
              title: "Product Name",
              type: "string",
            },

            {
              name: "price",
              title: "Price",
              type: "number",
            },

            {
              name: "quantity",
              title: "Quantity",
              type: "number",
            },
          ],
        },
      ],
    }),
  ],
});