/* The eight treatments, in the order they appear on the Treatments page */
export const treatments = [
  {
    id: 'fue', short: 'FUE', name: 'FUE: Follicular Unit Extraction', kind: 'Surgical',
    text: [
      'Follicles are taken one by one from the back or sides of the scalp with a very small punch. The surgeon makes tiny channels in the thinning area and places each graft with fine forceps.',
      'When the channels are made with sapphire blades, it is called Sapphire FUE.',
    ],
    image: { src: '/img/fue.jpg', width: 830, height: 362, alt: 'FUE in three steps: extraction, sorting and preservation, implantation' },
  },
  {
    id: 'dhi', short: 'DHI', name: 'DHI: Direct Hair Implantation', kind: 'Surgical',
    text: [
      'Follicles, usually collected by FUE, are loaded into an implanter pen such as the Choi pen. The pen makes the opening and places the graft in one movement.',
      'This gives the surgeon close control over angle, depth and direction.',
    ],
    image: { src: '/img/dhi.jpg', width: 834, height: 440, alt: 'DHI in four steps with a Choi implanter pen: loading, insertion, implantation, needle withdrawal' },
  },
  {
    id: 'hybrid', short: 'Hybrid transplant', name: 'Hybrid transplant', kind: 'Surgical',
    text: [
      'Two methods in one procedure. Most often, FUE covers the crown and larger areas, and DHI pens are used along the front hairline, where direction shows most.',
      'In some cases that need many grafts, surgeons combine strip surgery (FUT) with FUE.',
    ],
    image: { src: '/img/hybrid.jpg', width: 848, height: 372, alt: 'Hybrid transplant: FUE harvesting, graft preservation, then DHI implantation' },
  },
  {
    id: 'beard', short: 'Beard transplant', name: 'Beard transplant', kind: 'Surgical',
    text: ['Healthy follicles are taken one by one from the back or sides of the scalp, usually by FUE, and placed in patchy or bare parts of the beard, moustache or sideburns.'],
    image: { src: '/img/beard.jpg', width: 858, height: 430, alt: 'Beard transplant: donor grafts, planning along the jaw and cheek, and graft angle' },
  },
  {
    id: 'eyebrow', short: 'Eyebrow transplant', name: 'Eyebrow transplant', kind: 'Surgical',
    text: ['Follicles, usually from behind the ears, are placed in the brow to make it fuller and better defined. Because this is scalp hair, it keeps growing and needs regular trimming.'],
    image: { src: '/img/eyebrow.jpg', width: 1280, height: 540, alt: 'Eyebrow transplant: single-hair donor grafts, the planned eyebrow shape, and grafts placed at a flat angle' },
  },
  {
    id: 'prp', short: 'PRP therapy', name: 'PRP: Platelet-Rich Plasma', kind: 'Non-surgical',
    text: ['A small sample of your blood is spun in a centrifuge to separate the part rich in platelets and growth factors. This is injected into the thinning area to support weak follicles.'],
    image: { src: '/img/prp-gfc.jpg', width: 1086, height: 512, alt: 'PRP and GFC in four steps: blood sample, centrifuge, extraction, injection into the scalp' },
  },
  {
    id: 'gfc', short: 'GFC therapy', name: 'GFC: Growth Factor Concentrate', kind: 'Non-surgical',
    text: ['GFC also starts with a blood sample. A special kit then draws out the growth factors without red or white blood cells, and the concentrate is injected into the scalp.'],
    image: { src: '/img/gfc.jpg', width: 1280, height: 720, alt: 'GFC in four steps: blood sample, GFC tube, growth factors separated from blood cells, injection into the scalp' },
  },
  {
    id: 'microneedling', short: 'Microneedling', name: 'Microneedling', kind: 'Non-surgical',
    text: [
      'Tiny sterile needles make controlled micro-injuries in the scalp. The skin’s healing response increases blood flow and collagen around the follicles.',
      'At a clinic this is done with a dermapen, often together with a serum.',
    ],
    image: { src: '/img/microneedling.jpg', width: 1082, height: 368, alt: 'Microneedling pen on the scalp, with a cross-section of the skin and follicles' },
  },
];

/* Also sent to Google as an FAQ, so the words on the page and in Google always match */
export const questions = [
  { q: 'Which treatment is right for me?', a: 'It depends on the cause, how much hair you have lost and how strong your donor area is. A scalp analysis answers most of this.' },
  { q: 'Where will my consultation be?', a: 'In the city nearest to you. We work with partner doctors and clinics in major cities across India, and we schedule the visit for you.' },
  { q: 'Does a transplant hurt?', a: 'Transplants are done under local anaesthetic, so the area is numb. Some soreness and swelling afterwards is normal.' },
  { q: 'When will I see a change?', a: 'Transplanted hair often sheds in the first weeks, then regrows over several months. Full results can take around a year.' },
  { q: 'What does it cost?', a: 'It depends on the treatment and how many grafts or sessions you need. The doctor explains the cost at your free consultation, before you decide anything. A hair transplant can start with a ₹1 down payment.' },
];
