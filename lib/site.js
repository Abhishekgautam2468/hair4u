/*
  Everything about the business that the site shows. Edit here; every page reads from it.
*/
export const site = {
  name: 'Hair4you Clinic',
  /* The live address, used for Google. Set NEXT_PUBLIC_SITE_URL in Vercel once there is a domain;
     until then Vercel's own address is used. */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4173')
  ).replace(/\/$/, ''),
  phone: '+91 92431 27133',
  phoneLink: 'tel:+919243127133',
  email: 'hair4youclinic@gmail.com',
  address: 'Hazipur, Sector 104, Noida, Uttar Pradesh 201304',
  hours: '9:30 am to 8:30 pm',
  /* Already typed in when someone taps a WhatsApp link; they only press send */
  whatsapp: 'https://wa.me/919243127133?text=' + encodeURIComponent('Hi Hair4you Clinic, I would like to book a free consultation in my nearest city.'),
  /* Empty ones stay greyed out in the footer */
  instagram: 'https://www.instagram.com/hair4you_clinic',
  facebook: '',
  youtube: '',
};
export const mapLink = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${site.name}, ${site.address}`);

/*
  The enquiry pop-up shown when someone first opens the site:
    'closable'  has a small cross; if closed, it comes back on the next visit
    'required'  no cross, must be filled in before browsing
    'off'       not shown
*/
export const entryForm = 'closable';

/* The treatments people can tick, the same in the pop-up and on the Book page */
export const choices = [
  { name: 'Hair transplant', photo: 'transplant' },
  { name: 'GFC', photo: 'gfc' },
  { name: 'Beard transplant', photo: 'beard' },
  { name: 'Hair regrowth', photo: 'regrowth' },
  { name: 'PRP', photo: 'prp' },
  { name: 'Hair fall treatment', photo: 'fall' },
];
