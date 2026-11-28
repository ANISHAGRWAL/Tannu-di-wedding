/**
 * Centralized Wedding Configuration — Akash & Tannu (Royal Crimson & Gold Edition)
 */
window.WEDDING_CONFIG = {
  couple: {
    groom: "Akash",
    bride: "Tannu",
    displayNames: "Akash & Tannu",
    familiesClosing: "The Bhartia & Modi Families"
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
      parents: ["Mrs. Nisha Bhartia", "Mr. Rajesh Bhartia"],
      grandparentsLabel: "Grandson of",
      grandparents: ["Late Geeta Devi", "Late Parmeshwar Lal Bhartia"]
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

  share: {
    url: "https://akashwedstannu.netlify.app/",
    message: [
      "🙏🏻 *राधे राधे* 🙏🏻",
      "",
      "श्री गणेश जी एवं राधा-कृष्ण जी के असीम आशीर्वाद से हमारे परिवार में शुभ मंगल बेला आई है। ❤️",
      "",
      "*आकाश एवं तन्नु* के शुभ विवाह का पावन अवसर आया है।",
      "",
      "_“भेज रहे हैं नेह निमंत्रण, प्रियवर तुम्हें बुलाने को,_",
      "_हे मानव के राजहंस, तुम भूल न जाना आने को।”_ 💐",
      "",
      "इस मंगलमय अवसर पर आप सपरिवार पधारकर अपनी गरिमामयी उपस्थिति से नवयुगल को स्नेह एवं आशीर्वाद प्रदान करें और हमारी खुशियों को और भी यादगार बनाएँ।",
      "",
      "✨ *शुभ विवाह समारोह*",
      "📅 19 जनवरी 2027",
      "📍 श्री अग्रसेन भवन, मधुपुर, झारखंड",
      "",
      "🎶 *संगीत संध्या*",
      "📅 18 जनवरी 2027",
      "",
      "💌 *विवाह निमंत्रण एवं समारोह की जानकारी:*",
      "https://akashwedstannu.netlify.app/",
      "",
      "सप्रेम एवं सादर आमंत्रित,",
      "*समस्त मोदी एवं भारतीया परिवार* 🙏🏻"
    ].join("\n")
  },

  rsvp: {
    endpoint: "",
    storageKey: "akash_tannu_rsvp_preview_v1"
  }
};
