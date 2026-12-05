export const homepagePhoto = {
  source: 'https://lh3.googleusercontent.com/grass-cs/AABkmLeJn4SJP-pGzbvkHTMjmH3AAHj-hTukRL_a95PfxB6QKnwTC3-OROJPqC_W3ZNRwHurO5bw6nxA2bfomIt5FfCqIAvFmyjdQlNWpFZF_VPecbNZPL3IOklWP_sQkwAD71wuH2RPtQ=w1600',
  alt: {
    en: 'A white temple and a statue in its courtyard at sunset',
    te: 'సూర్యాస్తమయ సమయంలో తెల్లని ఆలయం, ప్రాంగణంలో విగ్రహం'
  },
  sourceLabel: { en: 'Photo source', te: 'ఫోటో మూలం' }
} as const;

export const home = {
  welcome: { en: 'Welcome to our hometown', te: 'మన ఊరికి స్వాగతం' },
  description: {
    en: 'A place where traditions live on, memories are cherished, and generations remain connected.',
    te: 'సంప్రదాయాలు నిలిచే, జ్ఞాపకాలను పదిలంగా దాచుకునే, తరతరాలు కలిసుండే మన ఊరు.'
  },
  explore: { en: 'Explore our village', te: 'మన ఊరిని తెలుసుకోండి' },
  discover: { en: 'Discover our places', te: 'మన ప్రదేశాలు చూడండి' },
  story: { en: 'A village with a story', te: 'ఒక ఊరు, ఒక కథ' },
  storyTitle: { en: 'A little place, a big heart.', te: 'చిన్న ఊరు, పెద్ద మనసు.' },
  storyBody: {
    en: 'Pedda Govinda Palli sits where the Swarnamukhi river meets the Bay of Bengal. Paddy fields lie to the north and aquaculture ponds to the south, and people of every faith celebrate Moharram, Gandham and the temple festivals together. This site keeps those stories, wherever life takes us.',
    te: 'స్వర్ణముఖి నది బంగాళాఖాతంలో కలిసే చోట పెద్ద గోవిందపల్లి ఉంది. ఉత్తరాన వరి పొలాలు, దక్షిణాన ఆక్వా చెరువులు ఉంటాయి. మొహర్రం, గంధం, ఆలయ పండుగలను అన్ని మతాల వారు కలిసి జరుపుకుంటారు. మనం ఎక్కడ ఉన్నా ఆ కథలను పదిలపరిచే వేదిక ఇది.'
  },
  storyLink: { en: 'Discover our story', te: 'మన కథను తెలుసుకోండి' },
  entries: [
    { page: 'places', name: { en: 'Our places', te: 'మన ప్రదేశాలు' }, icon: 'heritage',
      text: { en: 'Temples, the school, beaches and the river mouth', te: 'ఆలయాలు, పాఠశాల, బీచ్‌లు, నదీ సంగమం' } },
    { page: 'culture', name: { en: 'Our traditions', te: 'మన సంప్రదాయాలు' }, icon: 'culture',
      text: { en: 'Moharram, Gandham, Vinayaka Chavithi and temple festivals', te: 'మొహర్రం, గంధం, వినాయక చవితి, ఆలయ పండుగలు' } },
    { page: 'people', name: { en: 'Our people', te: 'మన ప్రజలు' }, icon: 'people',
      text: { en: 'Achievers, elders and their memories', te: 'ప్రతిభావంతులు, పెద్దలు, వారి జ్ఞాపకాలు' } },
    { page: 'gallery', name: { en: 'Our memories', te: 'మన జ్ఞాపకాలు' }, icon: 'gallery',
      text: { en: 'Photos of village life and celebrations', te: 'గ్రామ జీవనం, వేడుకల చిత్రాలు' } },
    { page: 'leadership', name: { en: 'Our leaders', te: 'మన నాయకులు' }, icon: 'people',
      text: { en: 'The Sarpanch, Upa-Sarpanch and ward members', te: 'సర్పంచ్, ఉప సర్పంచ్, వార్డు సభ్యులు' } }
  ],
  memoryTitle: { en: 'Memories that connect us', te: 'మనల్ని కలిపే జ్ఞాపకాలు' },
  memoryBody: {
    en: 'A village album begins with the photographs people choose to share. Help preserve a moment from your part of the village story.',
    te: 'ప్రజలు పంచుకునే చిత్రాలతోనే గ్రామ ఆల్బమ్ మొదలవుతుంది. మీ జ్ఞాపకంలోని ఒక క్షణాన్ని పదిలపరచడంలో తోడ్పడండి.'
  },
  galleryLink: { en: 'Explore the gallery', te: 'చిత్రాలు చూడండి' },
  noticeLink: { en: 'All announcements', te: 'అన్ని ప్రకటనలు' },
  connect: { en: 'No matter where we go, our roots remain here.', te: 'మనం ఎక్కడికి వెళ్లినా మన మూలాలు ఇక్కడే.' },
  connectBody: { en: 'Share a memory, a photograph or a piece of village history.', te: 'ఒక జ్ఞాపకాన్ని, చిత్రాన్ని లేదా గ్రామ చరిత్రలోని ఒక భాగాన్ని పంచుకోండి.' }
} as const;
