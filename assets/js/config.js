/*
  Contact details and form settings. Edit this file only; every page reads from it.
  Anything left as '' shows as a marked placeholder on the site.
*/
window.HAIR4YOU = {
  phone: '+91 92431 27133',
  whatsapp: '919243127133',   // digits only, with country code
  /* Already typed in when someone taps a WhatsApp link; they only press send */
  whatsappMessage: 'Hi Hair4you Clinic, I would like to book a free consultation in my nearest city.',
  email: 'hair4youclinic@gmail.com',
  address: 'Hazipur, Sector 104, Noida, Uttar Pradesh 201304',   // tapping it opens Google Maps
  hours: '9:30 am to 8:30 pm',

  /* Full links to the social pages. The WhatsApp icon uses the number above. */
  instagram: 'https://www.instagram.com/hair4you_clinic',
  facebook: '',
  youtube: '',

  /*
    Where form details go. The site has no backend, so choose one:
      1. formEndpoint: the Google Sheet's web app URL (ends in /exec); each enquiry becomes a row.
         A form service such as Formspree also works; details then arrive by email.
      2. whatsapp (above): opens WhatsApp with the details typed in; the visitor presses send.
    If both are set, formEndpoint is used. If neither is set, the forms run in preview
    mode: they check the fields but send nothing, and say so.
    If you set formEndpoint, also update "How the forms work" in privacy.html.
  */
  formEndpoint: '',

  /*
    The enquiry form shown when someone first opens the site:
      'closable'  has a small cross; if closed, it comes back on the next visit
      'required'  no cross, must be filled in before browsing
      'off'       not shown
  */
  entryForm: 'closable'
};
