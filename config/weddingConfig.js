/**
 * Centralized Wedding Configuration — Akash & Tannu (Royal Crimson & Gold Edition)
 */
window.WEDDING_CONFIG = {
  couple: {
    groom: "Akash",
    bride: "Tannu",
    displayNames: "Akash & Tannu",
    familiesClosing: "The Bhartiya & Modi Families"
  },

  weddingDate: {
    isoIST: "2027-01-19T19:00:00+05:30",
    displayFull: "Tuesday, 19 January 2027",
    displayShort: "19 January 2027"
  },

  invitationMessage: {
    hindi: "आप सभी सपरिवार सादर आमंत्रित हैं।",
    english:
      "With the blessings of our elders and the love of our families, we invite you to join us as we begin a beautiful new chapter together."
  },

  assets: {
    background: "assets/images/background.png",
    openingCover: "assets/images/opening.png"
  },

  families: {
    groomSide: {
      name: "Akash",
      soloImg: "assets/images/akash.png", // Set to "assets/images/akash.jpg" (or .jpeg/.png) once Akash's solo photo is added
      relationLabel: "Son of",
      parents: ["Mrs. Nisha Bhartiya", "Mr. Rajesh Bhartiya"],
      grandparentsLabel: "Grandson of",
      grandparents: ["Late Geeta Devi", "Late Parmeshwar Lal Bhartiya"]
    },
    brideSide: {
      name: "Tannu",
      soloImg: "assets/images/tannu.jpeg",
      relationLabel: "Daughter of",
      parents: ["Mrs. Nilu Modi", "Late Dilip Kumar Modi"],
      grandparentsLabel: "Granddaughter of",
      grandparents: ["Late Jai Devi", "Late Purushottam Lal Modi"]
    }
  },

  events: [
    {
      id: "sangeet",
      title: "Sangeet Sandhya",
      hindiTitle: "संगीत संध्या - नृत्य एवं संगीत",
      dayOfWeek: "Monday",
      date: "Monday, 18 January 2027",
      time: "7:00 PM onwards",
      isoStartUTC: "20270118T133000Z",
      isoEndUTC: "20270118T173000Z",
      gcalStart: "20270118T190000",
      gcalEnd: "20270118T230000",
      photo: "assets/images/couple-4.png",
      photoAlt: "Akash and Tannu wearing floral garlands",
      photoPos: "center 20%",
      description:
        "An evening of music, joyous dance, and heartfelt celebrations as both families come together."
    },
    {
      id: "wedding",
      title: "Wedding Ceremony",
      hindiTitle: "स्वागत समारोह एवं शुभ विवाह",
      dayOfWeek: "Tuesday",
      date: "Tuesday, 19 January 2027",
      time: "7:00 PM onwards",
      isoStartUTC: "20270119T133000Z",
      isoEndUTC: "20270119T183000Z",
      gcalStart: "20270119T190000",
      gcalEnd: "20270119T235900",
      photo: "assets/images/couple-1.jpeg",
      photoAlt: "Akash and Tannu in warm evening light",
      photoPos: "center 22%",
      description:
        "Welcome ceremony, sacred vows beneath the mandap, and warm blessings for a lifetime of togetherness."
    }
  ],

  venue: {
    name: "Shri Agrasen Bhavan",
    addressLines: ["Agrasen Bhavan Road, Madhupur", "Jharkhand, India"],
    fullAddress: "Shri Agrasen Bhavan, Agrasen Bhavan Road, Madhupur, Jharkhand, India",
    googleMapsUrl: "https://maps.app.goo.gl/WCqAkpy6i5GBKYiT7?g_st=aw"
  },

  photos: {
    jharokha: {
      src: "assets/images/couple-2.png",
      alt: "Akash and Tannu in matching maroon attire overlooking sunlit hills",
      caption:
        "A journey of friendship, understanding and love, now stepping into a beautiful new life together."
    },
    gallery: [
      {
        src: "assets/images/couple-2.png",
        alt: "Akash and Tannu in maroon ethnic attire",
        caption: "Golden hour smiles & shared dreams",
        pos: "center 46%"
      },
      {
        src: "assets/images/couple-1.jpeg",
        alt: "Akash and Tannu with engagement floral garlands",
        caption: "Celebrations filled with garlands & blessings",
        pos: "center 18%"
      },
      {
        src: "assets/images/couple-4.png",
        alt: "Akash and Tannu under warm evening garden lights",
        caption: "Under warm lantern skies",
        pos: "center 20%"
      },
      {
        src: "assets/images/couple-3.png",
        alt: "Akash and Tannu walking together in the woods",
        caption: "Walking hand in hand into forever",
        pos: "center 16%"
      }
    ]
  },

  music: {
    audioSrc: "assets/audio/bg.m4a",
    title: "Royal Wedding Instrumental",
    defaultVolume: 0.35
  },

  rsvp: {
    endpoint: "",
    storageKey: "akash_tannu_rsvp_preview_v1"
  }
};
