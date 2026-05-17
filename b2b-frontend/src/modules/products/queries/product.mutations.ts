

export const createProductMutation = `
  *[_type == "product"]{
    _id
  }
`;