import type { Localized } from './site';

const latitude = 14.0798958;
const longitude = 80.1085615;

// Village location and key facts, shown on the home page. Facts come from village contributors.
export const village = {
  mapQuery: 'Govindapalli, Kothapatnam, Andhra Pradesh 524411',
  placeUrl: 'https://www.google.com/maps/place/Govindapalli,+Kothapatnam,+Andhra+Pradesh+524411/data=!4m2!3m1!1s0x3a4daaad4006676b:0xe7dda2fba81169aa',
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${latitude}%2C${longitude}`,
  facts: [
    { label: { en: 'Mandal', te: 'మండలం' }, value: { en: 'Kota', te: 'కోట' } },
    { label: { en: 'District', te: 'జిల్లా' }, value: { en: 'SPSR Nellore', te: 'శ్రీ పొట్టి శ్రీరాములు నెల్లూరు' } },
    { label: { en: 'PIN code', te: 'పిన్ కోడ్' }, value: { en: '524411', te: '524411' } },
    { label: { en: 'Population', te: 'జనాభా' }, value: { en: 'About 2,000', te: 'సుమారు 2,000' } },
    { label: { en: 'Nearest town', te: 'దగ్గరి పట్టణం' }, value: { en: 'Kota, 10 km', te: 'కోట, 10 కి.మీ.' } },
    { label: { en: 'Railway station', te: 'రైల్వే స్టేషన్' }, value: { en: 'Gudur, 40 km', te: 'గూడూరు, 40 కి.మీ.' } }
  ] satisfies { label: Localized; value: Localized }[]
};
