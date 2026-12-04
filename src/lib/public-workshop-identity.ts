const website = 'https://digitecme.com';

// Storefront facts shared by the website and the read-only assistant endpoint.
// Hours, entrance coordinates and workshop approvals are kept in the owner audit.
export const publicWorkshopIdentity = {
  name: 'Digi-Tec Performance Center',
  website,
  streetAddress: 'Al Quoz Industrial Area 3',
  city: 'Dubai',
  country: 'UAE',
  postalCountry: 'AE',
  address: 'Al Quoz Industrial Area 3, Dubai, UAE',
  addressAr: 'القوز الصناعية 3، دبي، الإمارات العربية المتحدة',
  phone: '+971 4 340 2223',
  whatsapp: 'https://wa.me/97143402223',
  email: 'info@digitecme.com',
  establishedYear: 2002,
  ids: {
    organization: `${website}/#organization`,
    business: `${website}/#business`,
    website: `${website}/#website`,
  },
} as const;
