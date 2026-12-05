export const languages = ['en', 'te'] as const;
export type Language = typeof languages[number];
export type Localized = Record<Language, string>;

export const pages = {
  about: {
    label: { en: 'About', te: 'మా గురించి' },
    title: { en: 'Our village, our story', te: 'మన ఊరు, మన కథ' },
    description: {
      en: 'A place for the stories, landscapes and memories that connect people to Pedda Govinda Palli.',
      te: 'పెద్ద గోవిందపల్లితో మనల్ని కలిపే కథలు, ప్రకృతి దృశ్యాలు, జ్ఞాపకాలకు ఈ వేదిక.'
    },
    sections: [
      { key: 'history', name: { en: 'Village history', te: 'గ్రామ చరిత్ర' } },
      { key: 'geography', name: { en: 'Geography and village facts', te: 'గ్రామ భౌగోళిక వివరాలు' } },
      { key: 'timeline', name: { en: 'Through the years', te: 'కాలక్రమంలో మన ఊరు' } }
    ]
  },
  places: {
    label: { en: 'Places', te: 'ప్రదేశాలు' },
    title: { en: 'Places that define us', te: 'మన ఊరికి గుర్తింపునిచ్చే ప్రదేశాలు' },
    description: {
      en: 'Explore the places of worship, community spaces and landmarks that residents want to preserve in the village record.',
      te: 'గ్రామ చరిత్రలో నిలిచిపోవాలని గ్రామస్థులు కోరుకునే ప్రార్థనా స్థలాలు, ప్రజా ప్రాంగణాలు, ముఖ్య ప్రదేశాలను తెలుసుకోండి.'
    },
    sections: [
      { key: 'worship', name: { en: 'Places of worship', te: 'ప్రార్థనా స్థలాలు' } },
      { key: 'education', name: { en: 'Education', te: 'విద్య' } },
      { key: 'landmarks', name: { en: 'Village landmarks', te: 'ముఖ్య ప్రదేశాలు' } },
      { key: 'coast', name: { en: 'Coast and outdoors', te: 'సముద్రతీరం, ప్రకృతి' } }
    ]
  },
  culture: {
    label: { en: 'Culture', te: 'సంస్కృతి' },
    title: { en: 'Our traditions, our identity', te: 'మన సంప్రదాయాలు, మన గుర్తింపు' },
    description: {
      en: 'The festivals, customs and gatherings that bring people together across generations.',
      te: 'తరతరాల ప్రజలను కలిపే పండుగలు, ఆచారాలు, వేడుకలు.'
    },
    sections: [
      { key: 'festivals', name: { en: 'Festivals and celebrations', te: 'పండుగలు, వేడుకలు' } },
      { key: 'customs', name: { en: 'Customs and traditions', te: 'ఆచారాలు, సంప్రదాయాలు' } },
      { key: 'events', name: { en: 'Community calendar', te: 'గ్రామ కార్యక్రమాల క్యాలెండర్' } }
    ]
  },
  people: {
    label: { en: 'People', te: 'మన ప్రజలు' },
    title: { en: 'Our people, our pride', te: 'మన ప్రజలు, మన గర్వం' },
    description: {
      en: 'Meet the people who give the village its character and discover the experiences they want to pass on.',
      te: 'మన ఊరికి ప్రత్యేకత తెచ్చే వారిని, వారు తరువాతి తరాలతో పంచుకోవాలనుకునే అనుభవాలను తెలుసుకోండి.'
    },
    sections: [
      { key: 'achievers', name: { en: 'Village achievers', te: 'గ్రామ ప్రతిభావంతులు' } },
      { key: 'memories', name: { en: 'Elders and village memories', te: 'పెద్దల జ్ఞాపకాలు' } },
      { key: 'community', name: { en: 'Community contributions', te: 'గ్రామానికి చేసిన సేవలు' } }
    ]
  },
  gallery: {
    label: { en: 'Gallery', te: 'చిత్రాలు' },
    title: { en: 'Memories of our village', te: 'మన ఊరి జ్ఞాపకాలు' },
    description: {
      en: 'An album for everyday moments, celebrations and photographs worth passing down.',
      te: 'రోజువారీ క్షణాలు, వేడుకలు, తరతరాలకు అందించదగిన చిత్రాల కోసం ఒక ఆల్బమ్.'
    },
    sections: [
      { key: 'village-life', name: { en: 'Village life', te: 'గ్రామ జీవనం' } },
      { key: 'celebrations', name: { en: 'Celebrations and heritage', te: 'వేడుకలు, వారసత్వం' } },
      { key: 'archive', name: { en: 'Historical photographs', te: 'పాత చిత్రాలు' } }
    ]
  },
  leadership: {
    label: { en: 'Leadership', te: 'పాలకవర్గం' },
    title: { en: 'Village leadership', te: 'మన గ్రామ పాలకవర్గం' },
    description: {
      en: 'A record of elected representatives, panchayat administration and public works, with sources and verification dates.',
      te: 'ఎన్నికైన ప్రతినిధులు, పంచాయతీ పరిపాలన, ప్రజా పనుల వివరాలు. మూలాలు, ధృవీకరణ తేదీలు కూడా ఉంటాయి.'
    },
    sections: [
      { key: 'sarpanch', name: { en: 'Sarpanch', te: 'సర్పంచ్' } },
      { key: 'upa-sarpanch', name: { en: 'Upa-Sarpanch', te: 'ఉప సర్పంచ్' } },
      { key: 'ward', name: { en: 'Ward members', te: 'వార్డు సభ్యులు' } },
      { key: 'administration', name: { en: 'Panchayat administration', te: 'పంచాయతీ పరిపాలన' } },
      { key: 'panchayat', name: { en: 'Gram Panchayat information', te: 'గ్రామ పంచాయతీ సమాచారం' } },
      { key: 'works', name: { en: 'Development works', te: 'అభివృద్ధి పనులు' } },
      { key: 'meetings', name: { en: 'Gram Sabha and public meetings', te: 'గ్రామ సభ, ప్రజా సమావేశాలు' } },
      { key: 'former', name: { en: 'Former village leaders', te: 'మాజీ గ్రామ నాయకులు' } }
    ]
  },
  directory: {
    label: { en: 'Directory', te: 'సేవలు' },
    title: { en: 'Village directory', te: 'గ్రామ సేవల వివరాలు' },
    description: {
      en: 'Find verified public contacts, facilities and services for the village.',
      te: 'గ్రామానికి సంబంధించిన ధృవీకరించిన ప్రజా సంప్రదింపు వివరాలు, సదుపాయాలు, సేవలను తెలుసుకోండి.'
    },
    sections: [
      { key: 'contacts', name: { en: 'Public contacts', te: 'ప్రజా సంప్రదింపు వివరాలు' } },
      { key: 'schools', name: { en: 'Schools and education', te: 'పాఠశాలలు, విద్య' } },
      { key: 'facilities', name: { en: 'Public facilities', te: 'ప్రజా సదుపాయాలు' } },
      { key: 'services', name: { en: 'Government services', te: 'ప్రభుత్వ సేవలు' } }
    ]
  },
  announcements: {
    label: { en: 'Announcements', te: 'ప్రకటనలు' },
    title: { en: 'Village announcements', te: 'గ్రామ ప్రకటనలు' },
    description: {
      en: 'Public notices, dates for your diary and updates from the community.',
      te: 'ప్రజా ప్రకటనలు, ముఖ్య తేదీలు, గ్రామ సమాచారం.'
    },
    sections: [
      { key: 'official', name: { en: 'Official notices', te: 'అధికారిక ప్రకటనలు' } },
      { key: 'community', name: { en: 'Community updates', te: 'గ్రామ సమాచారం' } },
      { key: 'events', name: { en: 'Upcoming events', te: 'రాబోయే కార్యక్రమాలు' } }
    ]
  },
  contribute: {
    label: { en: 'Contribute', te: 'పంచుకోండి' },
    title: { en: 'Share a piece of home', te: 'మన ఊరి జ్ఞాపకాన్ని పంచుకోండి' },
    description: {
      en: 'Help tell the story of Pedda Govinda Palli. A family photo, a remembered detail or a correction can make the village record richer.',
      te: 'పెద్ద గోవిందపల్లి కథను చెప్పడంలో తోడ్పడండి. కుటుంబ చిత్రం, ఒక జ్ఞాపకం లేదా సవరణ గ్రామ చరిత్రను మరింత బాగా నమోదు చేయడానికి ఉపయోగపడుతుంది.'
    },
    sections: [
      { key: 'photo', name: { en: 'Contribute a photo or story', te: 'చిత్రం లేదా కథను పంచుకోండి' } },
      { key: 'correction', name: { en: 'Suggest a place or correction', te: 'ప్రదేశాన్ని సూచించండి లేదా సవరణ పంపండి' } },
      { key: 'volunteer', name: { en: 'Volunteer', te: 'స్వచ్ఛందంగా తోడ్పడండి' } }
    ]
  },
  search: {
    label: { en: 'Search', te: 'వెతకండి' },
    title: { en: 'Search the village site', te: 'గ్రామ వెబ్‌సైట్‌లో వెతకండి' },
    description: {
      en: 'Find pages, stories, people, events and village information.',
      te: 'పేజీలు, కథలు, వ్యక్తులు, కార్యక్రమాలు, గ్రామ సమాచారాన్ని వెతకండి.'
    },
    sections: []
  }
} satisfies Record<string, { label: Localized; title: Localized; description: Localized; sections: { key: string; name: Localized }[] }>;

export type Page = keyof typeof pages;
export const pageKeys = Object.keys(pages) as Page[];
export const primaryPages = ['about', 'places', 'culture', 'people', 'gallery'] as const;
export const villagePages = ['leadership', 'directory', 'announcements'] as const;
// Pages kept off the site until their content is ready. Remove a page from this list to publish it.
export const hiddenPages: readonly Page[] = ['people'];
export const villageName = { en: 'Pedda Govinda Palli', te: 'పెద్ద గోవిందపల్లి' };
export const tagline = { en: 'Our village, our pride', te: 'మన ఊరు – మన గర్వం' };
export const ui = {
  skip: { en: 'Skip to content', te: 'ప్రధాన విషయానికి వెళ్లండి' },
  home: { en: 'Home', te: 'ముఖపుట' },
  menu: { en: 'Menu', te: 'మెనూ' },
  more: { en: 'Village information', te: 'గ్రామ సమాచారం' },
  english: { en: 'English', te: 'English' },
  telugu: { en: 'తెలుగు', te: 'తెలుగు' },
  illustration: { en: 'Illustration · AI-generated', te: 'చిత్రణ · కృత్రిమ మేధతో రూపొందించబడింది' },
  all: { en: 'All', te: 'అన్నీ' },
  pending: { en: 'Verified entries will appear here as they are approved.', te: 'ధృవీకరించి ఆమోదించిన వివరాలు ఇక్కడ కనిపిస్తాయి.' },
  emptyPage: { en: 'We are still collecting information for this page. Know something that belongs here?', te: 'ఈ పేజీ కోసం వివరాలు సేకరిస్తున్నాం. ఇక్కడ ఉండాల్సిన సమాచారం మీకు తెలుసా?' },
  share: { en: 'Share it with us', te: 'మాతో పంచుకోండి' },
  close: { en: 'Close', te: 'మూసివేయండి' },
  directions: { en: 'Get directions', te: 'దారి చూడండి' },
  source: { en: 'Source', te: 'మూలం' },
  verified: { en: 'Last verified', te: 'చివరిసారి ధృవీకరించిన తేదీ' },
  published: { en: 'Published', te: 'ప్రచురించిన తేదీ' },
  archived: { en: 'Notice archive', te: 'పాత ప్రకటనలు' },
  noNotices: { en: 'There are no active announcements.', te: 'ప్రస్తుతం ప్రకటనలు లేవు.' },
  noPhotos: { en: 'Approved village photographs will appear here.', te: 'ఆమోదించిన గ్రామ చిత్రాలు ఇక్కడ కనిపిస్తాయి.' }
} satisfies Record<string, Localized>;
