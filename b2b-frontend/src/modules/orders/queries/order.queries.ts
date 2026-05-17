export const ordersQuery = `*[_type == "order"] | order(_createdAt desc){
  _id,
  customerName,
  email,
  phone,
  address,
  totalAmount,
  status,
  items,
  _createdAt
}`;