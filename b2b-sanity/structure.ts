import { StructureBuilder } from 'sanity/structure'

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      // HOME PAGE GROUP
      S.listItem()
        .title('Home Page')
        .child(
          S.list()
            .title('Home Sections')
            .items([
              S.documentTypeListItem('heroSection').title('Hero Section'),
              S.documentTypeListItem('featuresSection').title('About Section'),
              S.documentTypeListItem('testimonialsSection').title('Testimonials'),



              S.listItem()
                .title('Announcements')
                .child(S.documentList().title('Announcements').filter('_type == "announcements"')),
              S.listItem()
                .title('Custom Sections')
                .child(S.documentList().title('Custom Sections').filter('_type == "customSection"')),
            ])
        ),

      // E-COMMERCE GROUP
      S.listItem()
        .title('E-commerce')
        .child(
          S.list()
            .title('Sales & Inventory')
            .items([
              S.listItem()
                .title('Orders')
                .child(S.documentList().title('Orders').filter('_type == "order"')),
              S.listItem()
                .title('Products')
                .child(S.documentList().title('Products').filter('_type == "product"')),
              S.listItem()
                .title('Categories')
                .child(S.documentList().title('Categories').filter('_type == "category"')),
            ])
        ),

      // SETTINGS GROUP
      S.listItem()
        .title('Settings')
        .child(
          S.list()
            .title('Settings')
            .items([
              S.documentTypeListItem('siteSettings').title('Site Settings'),
              S.documentTypeListItem('contactSection').title('Contact Information'),



            ])
        ),

      S.divider(),

      // WORK CATEGORIES (PORTFOLIO) - showing at root level
      S.listItem()
        .title('Work Categories (Portfolio)')
        .child(S.documentList().title('Work Categories').filter('_type == "category"')), // Reusing category for now
    ])
