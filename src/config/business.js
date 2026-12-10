export const business = {
  name: 'Mehndi By Siddharth',
  locality: 'Samastipur',
  region: 'Bihar',
  address: 'Near SMRCK College, Bazar Samiti, Begampur',
  postalCode: '848101',
  phone: '',
  whatsapp: '+919155760536',
  coffeeTip: { upiId: 'atuladityax@slc', payeeName: 'Atul Aditya', amount: 100 },
  email: '',
  maps: 'https://maps.app.goo.gl/mMv92WSpsNCET2qSA',
  mapEmbed: 'https://maps.google.com/maps?q=25.8770578%2C85.7962462&z=16&output=embed',
  instagramHandle: '@mehndi_by_siddharth1',
  instagram: 'https://www.instagram.com/mehndi_by_siddharth1/',
  justdial: 'https://www.justdial.com/Samastipur/Mehndi-By-Siddharth-Near-Smrck-College-Bazar-Samiti-Begampur/9999P6274-6274-240405232559-L9E2_BZDET',
  weddingHub: 'https://dreamweddinghub.com/all/mehendi-artists/bihar/samastipur/mehndi-by-siddharth-a79967',
  bridalListing: 'https://setmyevent.com/mehendi-artists-in-samastipur',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || '',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
};

export const asset = (path) => business.basePath + path;
