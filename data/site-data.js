window.SITE_DATA = {
 "meta": {
  "title": "توماس",
  "lang": "ar"
 },
 "theme": {
  "purple": "#5b2a86",
  "gold": "#d9a520",
  "cream": "#fbf5e6",
  "gray": "#eeeae2",
  "darkBg": "#17111f",
  "darkText": "#f3ecdf",
  "radius": 14,
  "motion": true,
  "fontHeading": "DG Bebo B",
  "fontBody": "DG BeboT",
  "fontButton": "VEXA ITALIC",
  "bodySize": 19,
  "bodyWeight": "400",
  "lineHeight": 2.4
 },
 "fonts": [
  {
   "id": "f2kd4jo",
   "name": "VEXA",
   "asset": "as_b55v1d"
  },
  {
   "id": "f4gn2w9",
   "name": "VEXA ITALIC",
   "asset": "as_mgcv4b"
  },
  {
   "id": "f6q613q",
   "name": "DG BeboT",
   "asset": "as_3kpspa"
  },
  {
   "id": "fyem622",
   "name": "DG Bebo B",
   "asset": "as_zcl3zh"
  }
 ],
 "avatar": {
  "poses": {
   "greeting": "as_3nhbvt",
   "tea": "as_g6vp15",
   "thinking": "as_th0iu5",
   "laughing": "as_h26149",
   "surprised": "as_zc1zil",
   "speaking": "as_51smhv"
  },
  "custom": []
 },
 "greetings": [
  "إزيك يا جميل؟",
  "إزيك يا عسل؟"
 ],
 "returning": {
  "messages": [
   "إيه اللي جابك تاني؟ إنت متوصلتش معايا صح؟",
   "طب أنا زعلان منك ها.",
   "إيه ده، وحشتك ولا إيه؟ 😂"
  ],
  "btnContact": "يلا نتواصل",
  "btnReplay": "عايز تعيد القصة؟"
 },
 "sections": [
  {
   "id": "sec_welcome",
   "navTitle": "إزيك يا عسل؟",
   "scenes": [
    {
     "id": "sc_welcome",
     "template": "welcome",
     "pose": "greeting",
     "side": "right",
     "charSize": 300,
     "question": "تحب تعرف حكايتي ولا نتواصل على طول؟",
     "btnStory": "يلا احكيلي",
     "btnContact": "نتواصل على طول",
     "storyReply": "امسك كوباية الشاي يا جميل، دانت ضيفي النهارده"
    }
   ]
  },
  {
   "id": "sec_name",
   "navTitle": "اسم توماس جه منين؟",
   "scenes": [
    {
     "id": "sc_name1",
     "template": "dialogue",
     "title": "اسم توماس جه منين؟",
     "pose": "thinking",
     "side": "right",
     "charSize": 220,
     "tw": true,
     "lines": [
      {
       "who": "narr",
       "text": "أنا كنت صغير، وكنت شغال في التصوير في شركة."
      },
      {
       "who": "narr",
       "text": "وتحت مكان الشغل كان فيه مطعم اسمه توماس."
      },
      {
       "who": "narr",
       "text": "في وقت الفراغ كنت بقعد هناك وأتفرج على Peaky Blinders، وبالذات شخصية توماس شيلبي."
      }
     ]
    },
    {
     "id": "sc_name2",
     "template": "dialogue",
     "pose": "speaking",
     "side": "left",
     "charSize": 200,
     "tw": true,
     "lines": [
      {
       "who": "narr",
       "text": "ساعات لما كان يجي كلاينت، زمايلي في الشغل يقولولي:"
      },
      {
       "who": "other",
       "name": "زميلي",
       "text": "روح نادي من توماس"
      },
      {
       "who": "narr",
       "text": "وفي يوم، كلاينت فهم غلط وافتكر إن اسمي أنا توماس."
      },
      {
       "who": "narr",
       "text": "والاسم لزق."
      }
     ]
    },
    {
     "id": "sc_name3",
     "template": "dialogue",
     "pose": "surprised",
     "side": "right",
     "charSize": 220,
     "tw": true,
     "lines": [
      {
       "who": "narr",
       "text": "وبعدها بفترة جه كلاينت تاني، وأنا بكلمه سألته:"
      },
      {
       "who": "me",
       "text": "اسمك إيه؟"
      },
      {
       "who": "other",
       "name": "الكلاينت",
       "text": "توماس."
      },
      {
       "who": "me",
       "text": "اسمك الحقيقي يا ظريف؟"
      },
      {
       "who": "other",
       "name": "الكلاينت",
       "text": "والله توماس."
      },
      {
       "who": "me",
       "text": "طب ما أنا كمان توماس يا عم، وريني بطاقتك يا حبيبي."
      },
      {
       "who": "narr",
       "text": "خدت البطاقة منه واتصدمت، طلع اسمه توماس بجد!"
      }
     ]
    },
    {
     "id": "sc_name4",
     "template": "dialogue",
     "pose": "laughing",
     "side": "left",
     "charSize": 200,
     "tw": true,
     "lines": [
      {
       "who": "narr",
       "text": "ومن يومها الناس فضلت تناديني بالاسم ده، وأنا حبيته لأنه اسم مميز."
      },
      {
       "who": "narr",
       "text": "أنا حسام، بس أغلب الناس تعرفني باسم توماس."
      }
     ],
     "image": "as_hk48sc"
    }
   ]
  },
  {
   "id": "sec_me",
   "navTitle": "أنا مين؟",
   "scenes": [
    {
     "id": "sc_me",
     "template": "facets",
     "title": "أنا مين؟ أنا اللي ضاع من عمري سنين 😂",
     "pose": "thinking",
     "side": "left",
     "charSize": 230,
     "intro": "أنا بحب أجرب وأكتشف وأتعلم. وأي حاجة أشوفها بحب أفهم هي شغالة إزاي.",
     "items": [
      {
       "label": "بحب",
       "text": "أفلام الكوميدي والستاند أب. والتكنولوجيا والتصوير والجرافيك والفن، وأي حاجة فيها إبداع وتعلّم."
      },
      {
       "label": "لما أجرب",
       "text": "بحب أجرب بنفسي لو أقدر. ولما أكرر تجربة، ببتدي أفكر أحسنها إزاي، أو أعمل نسختي أنا منها."
      },
      {
       "label": "وسط الناس",
       "text": "لما أبقى مرتاح مع ناس بهزر وأضحّكهم. بس في الغالب بسمع أكتر ما بتكلم. وبحب أفهم مشاكل الناس وأساعدهم يشوفوها من زاوية تانية."
      },
      {
       "label": "بقدّر",
       "text": "الحرية، والاحترام، والصدق، والتقدير."
      },
      {
       "label": "مش بحب",
       "text": "الظلم، والكدب، والإهانة، وإن حد يتحكم فيا."
      },
      {
       "label": "بفرح بجد لما",
       "text": "أعمل حاجة كنت فاكر إني مش هعرف أعملها، أو أساعد حد، أو أعمل حاجة طالعة من خيالي."
      }
     ],
     "image": "as_2kn1v1",
     "flip": "yes"
    },
    {
     "id": "sc_dinner",
     "template": "interlude",
     "pose": "speaking",
     "side": "right",
     "charSize": 190,
     "btnNext": "اضغط هنا عشان نكمل العشا",
     "choice": {
      "on": true,
      "after": 0,
      "yesLabel": "موافق",
      "noLabel": "مش موافق",
      "yes": {
       "text": "نتعشى.",
       "pose": "speaking",
       "image": "as_wt3jdx"
      },
      "no": {
       "text": "يا عم ده احنا بيت أصحاب كرم، يعني إيه مش هتاكل؟ هتاكل غصب عنك.",
       "pose": "angry",
       "image": "as_wo8z6c"
      }
     },
     "lines": [
      {
       "who": "me",
       "text": "هنتعشى بقى يا حبيب قلبي."
      },
      {
       "who": "other",
       "name": "إنت",
       "text": "هتاكلنا إيه بقى يا عم؟"
      },
      {
       "who": "me",
       "text": "استنى وهفاجئك."
      },
      {
       "who": "me",
       "text": "اقرا بس الحبة دول عقبال ما الأكل يجهز."
      }
     ],
     "image": "as_f6s5v3"
    },
    {
     "id": "sc_budget",
     "template": "interlude",
     "pose": "surprised",
     "side": "right",
     "charSize": 190,
     "btnNext": "كمّل",
     "lines": [
      {
       "who": "other",
       "name": "إنت",
       "text": "معلش الميزانية بايظة الأيام دي يا أخويا... أو كل الأيام."
      }
     ],
     "image": "as_abpcql"
    },
    {
     "id": "sc_biscuit",
     "template": "interlude",
     "pose": "laughing",
     "side": "left",
     "charSize": 190,
     "btnNext": "كمّل",
     "lines": [
      {
       "who": "me",
       "text": "أحلى كيس بسكويت على أحلى شخصية يا معلم."
      }
     ],
     "image": "as_4spisw"
    },
    {
     "id": "sc_budget2",
     "template": "interlude",
     "pose": "angry",
     "side": "left",
     "charSize": 190,
     "btnNext": "كمّل",
     "lines": [
      {
       "who": "me",
       "text": "كل وإنت ساكت."
      }
     ],
     "image": "as_f0w8ob"
    }
   ]
  },
  {
   "id": "sec_jobs",
   "navTitle": "سبعة صنايع والبخت ضايع",
   "scenes": [
    {
     "id": "sc_jobs",
     "template": "timeline",
     "title": "سبعة صنايع والبخت ضايع",
     "pose": "laughing",
     "side": "none",
     "charSize": 200,
     "intro": "اشتغلت في حاجات كتير أوي.",
     "groups": [
      {
       "label": "المصانع",
       "items": [
        "مصنع ألومنيوم",
        "مصنع زجاج",
        "مصنع مناديل",
        "مصنع تغليف بسكويت وشوكولاتة"
       ]
      },
      {
       "label": "شغل بالإيد",
       "items": [
        "عامل بوفيه",
        "مساعد في سوبر ماركت",
        "مساعد نجار",
        "شيّال",
        "مساعد حداد",
        "مساعد كهرباء وميكانيكا"
       ]
      },
      {
       "label": "بيع",
       "items": [
        "بيع منتجات",
        "بيع منتجات أونلاين",
        "UGC"
       ]
      },
      {
       "label": "الكاميرا والكمبيوتر",
       "items": [
        "تصوير",
        "جرافيك ديزاين",
        "صناعة محتوى",
        "استشارات تصوير",
        "إنتاج محتوى تعليمي"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "sec_gear",
   "navTitle": "ست سنين تصوير",
   "scenes": [
    {
     "id": "sc_gear",
     "template": "story",
     "variant": "serious",
     "title": "ست سنين تصوير",
     "pose": "",
     "side": "none",
     "charSize": 200,
     "tw": false,
     "paragraphs": [
      "اشتغلت في التصوير حوالي ست سنين.",
      "في السنين دي جمعت كاميرات وعدسات ومعدات، واحدة ورا التانية.",
      "وفي حادثة، ضاعت مني المعدات كلها.",
      "كان عندي أصحاب كتير في أماكن مختلفة.",
      "بعد اللي حصل عدّيت بفترة صعبة نفسياً، ووقفت أنزّل صور على النت.",
      "وبعد كده، ناس كنت شايفهم قريبين مني كانوا ساعات يعدّوا عليا في الشارع كأنهم ما يعرفونيش.",
      "ده غيّر نظرتي للصحوبية وللثقة.",
      "ولحد دلوقتي مش حاسس إني رجعت زي ما كنت بالكامل."
     ],
     "quote": "مينفعش أي حد يدخل حياتي مهما كان هو مين.",
     "quoteNote": "القرب والثقة بيتكسبوا. ولازم أختار بعناية مين يقرب مني."
    }
   ]
  },
  {
   "id": "sec_edu",
   "navTitle": "التعليم",
   "scenes": [
    {
     "id": "sc_edu",
     "template": "story",
     "variant": "paper",
     "title": "أنا مش ضد التعليم... أنا ضد التعليم اللي على الورق.",
     "pose": "thinking",
     "side": "left",
     "charSize": 220,
     "tw": false,
     "paragraphs": [
      "ده رأيي أنا، مش حقيقة على الكل.",
      "شايف إن التعليم كتير بيركز على النظري، ويدّي التطبيق حيز صغير.",
      "أنا بحب أتعلم بالتجربة والشغل الفعلي.",
      "المعلومة الأكاديمية المفروض تسند الخبرة العملية، مش تاخد مكانها.",
      "وبسأل نفسي: إزاي واحد يدرس سنين، ولما يتخرج يتقاله \"معندكش خبرة\"؟",
      "والمعلومة اللي مبتتستخدمش بتتنسي بسهولة."
     ],
     "quote": "",
     "quoteNote": ""
    }
   ]
  },
  {
   "id": "sec_skills",
   "navTitle": "حاجات بعرف أعملها",
   "scenes": [
    {
     "id": "sc_skills",
     "template": "skills",
     "title": "حاجات بعرف أعملها والله",
     "pose": "speaking",
     "side": "none",
     "charSize": 200,
     "items": [
      "تصوير",
      "جرافيك ديزاين",
      "صناعة محتوى",
      "تصوير فيديو",
      "إضاءة وتكوين الكادر",
      "مونتاج ومعالجة صوت",
      "بيع المنتجات أونلاين",
      "شرح المعلومات ومساعدة المبتدئين"
     ]
    }
   ]
  },
  {
   "id": "sec_album",
   "navTitle": "ألبوم الأدلة الجنائية",
   "scenes": [
    {
     "id": "sc_album",
     "template": "album",
     "title": "ألبوم الأدلة الجنائية 😂"
    }
   ]
  },
  {
   "id": "sec_end",
   "navTitle": "شكراً",
   "scenes": [
    {
     "id": "sc_end",
     "template": "ending",
     "pose": "laughing",
     "side": "right",
     "charSize": 280,
     "btn": "يلا نتواصل",
     "lines": [
      {
       "who": "me",
       "text": "خد شوكولاتة. شكراً إنك قعدت معايا لحد الآخر."
      }
     ],
     "image": "as_dryvsy"
    }
   ]
  }
 ],
 "album": [
  {
   "id": "a1",
   "asset": "as_u2cots",
   "shape": "portrait"
  },
  {
   "id": "akhm8gz",
   "sourceKey": "album9_84e4119c00ce20fa42d2",
   "asset": "as_pd55uu",
   "shape": "portrait"
  },
  {
   "id": "a8pdoc4",
   "sourceKey": "album9_4a85a309ecea88724ae2",
   "asset": "as_fq61t9",
   "shape": "portrait"
  },
  {
   "id": "aj30uzn",
   "sourceKey": "album9_c774eb355e4bbb1c752c",
   "asset": "as_xvvpfk",
   "shape": "square"
  },
  {
   "id": "atbhps5",
   "sourceKey": "album9_a456e1f5f22b0a5ee4a3",
   "asset": "as_3nxmfr",
   "shape": "portrait"
  },
  {
   "id": "aephdti",
   "sourceKey": "album9_9794c0fddfdf75a4bcdb",
   "asset": "as_ng03v0",
   "shape": "portrait"
  },
  {
   "id": "avy5gdm",
   "sourceKey": "album9_d447680a837b7e806da3",
   "asset": "as_j519zf",
   "shape": "square"
  },
  {
   "id": "ada78o4",
   "sourceKey": "album9_3c55feeb04ec90341c63",
   "asset": "as_chykf9",
   "shape": "portrait"
  },
  {
   "id": "awuvn0g",
   "sourceKey": "album9_bfa3a7e0a8daaa13fe67",
   "asset": "as_4x9n83",
   "shape": "portrait"
  },
  {
   "id": "ay6fupd",
   "sourceKey": "album9_c1526eac5ce42f84c0e4",
   "asset": "as_xwyii2",
   "shape": "portrait"
  },
  {
   "id": "aek3wxn",
   "sourceKey": "album9_7583eecbb902b1181fe8",
   "asset": "as_1477f1",
   "shape": "square"
  },
  {
   "id": "aektuy4",
   "sourceKey": "album9_0dfb378e05ae967bb0ad",
   "asset": "as_nnllci",
   "shape": "square"
  },
  {
   "id": "a5r0drm",
   "sourceKey": "album9_3065ee854b8427ab1888",
   "asset": "as_lzi0ml",
   "shape": "square"
  },
  {
   "id": "a37qd8k",
   "sourceKey": "album9_88d59796717bf6c574c7",
   "asset": "as_0njwox",
   "shape": "square"
  },
  {
   "id": "ayc7ocw",
   "sourceKey": "album9_48db23f6fa468b9d1fc6",
   "asset": "as_mydzg0",
   "shape": "square"
  },
  {
   "id": "ab314cu",
   "sourceKey": "album9_1a08c8aadbd2fdfed003",
   "asset": "as_0g62j8",
   "shape": "portrait"
  },
  {
   "id": "al1t53q",
   "sourceKey": "album9_05f58825361a6c1a032b",
   "asset": "as_smr5nk",
   "shape": "portrait"
  },
  {
   "id": "a7kx0by",
   "sourceKey": "album9_d4401470fb1a037671d8",
   "asset": "as_r76bgf",
   "shape": "portrait"
  },
  {
   "id": "a7e30d4",
   "sourceKey": "album9_352a24b95d3f2fed5b48",
   "asset": "as_ay8899",
   "shape": "portrait"
  },
  {
   "id": "ae4197r",
   "sourceKey": "album9_add92f6a2d4dc6e25e58",
   "asset": "as_z5ncdi",
   "shape": "square"
  },
  {
   "id": "aequhta",
   "sourceKey": "album9_0da9d2c1eeacd3b30c70",
   "asset": "as_rmdxzg",
   "shape": "portrait"
  },
  {
   "id": "ar46hh7",
   "sourceKey": "album9_90de0e14c274f134a98a",
   "asset": "as_wevmh1",
   "shape": "portrait"
  },
  {
   "id": "ag98olx",
   "sourceKey": "album9_d5e858a30483103e7790",
   "asset": "as_su7f97",
   "shape": "portrait"
  },
  {
   "id": "aw72ap5",
   "sourceKey": "album9_cfa497bf830506bd873f",
   "asset": "as_42zk88",
   "shape": "portrait"
  },
  {
   "id": "amnhc73",
   "sourceKey": "album9_c078065682bfe867482e",
   "asset": "as_poau9d",
   "shape": "portrait"
  },
  {
   "id": "ag8wqt0",
   "sourceKey": "album9_c30199fd94cff3be7648",
   "asset": "as_02xmnp",
   "shape": "portrait"
  },
  {
   "id": "a5ogrem",
   "sourceKey": "album9_882a788a6f26c20a9887",
   "asset": "as_q61dqc",
   "shape": "portrait"
  },
  {
   "id": "aa0hy8s",
   "sourceKey": "album9_d20c82fd43713251e070",
   "asset": "as_uo4k3c",
   "shape": "portrait"
  },
  {
   "id": "aav9clt",
   "sourceKey": "album9_f015fa251b2e06445a1c",
   "asset": "as_3l07jf",
   "shape": "portrait"
  },
  {
   "id": "ac2mwjj",
   "sourceKey": "album9_73c06b8e3bb5d2d7b841",
   "asset": "as_4biokq",
   "shape": "portrait"
  },
  {
   "id": "a9cvorl",
   "sourceKey": "album9_39eb70af41b60500e2b8",
   "asset": "as_got2di",
   "shape": "portrait"
  },
  {
   "id": "ak1pkok",
   "sourceKey": "album9_589a1f11f3cebc3c670e",
   "asset": "as_gnkbu6",
   "shape": "portrait"
  },
  {
   "id": "a16xgk6",
   "sourceKey": "album9_93f88deb9173d654b3ba",
   "asset": "as_s47wey",
   "shape": "portrait"
  },
  {
   "id": "a216d07",
   "sourceKey": "album9_0de39af4dcb18eed256c",
   "asset": "as_4fuewq",
   "shape": "portrait"
  },
  {
   "id": "az3qtl9",
   "sourceKey": "album9_9af53830f7327dc85363",
   "asset": "as_rhf9ux",
   "shape": "portrait"
  },
  {
   "id": "a02m7x0",
   "sourceKey": "album9_79e8235505e56afd07db",
   "asset": "as_anmvqy",
   "shape": "portrait"
  },
  {
   "id": "a873olv",
   "sourceKey": "album9_13d564c813c9d6ab41b5",
   "asset": "as_t8xw4x",
   "shape": "landscape"
  },
  {
   "id": "axvswj9",
   "sourceKey": "album9_3fbc1e2a3e282c6d392b",
   "asset": "as_dazens",
   "shape": "portrait"
  },
  {
   "id": "adjrbvi",
   "sourceKey": "album9_4b787dc9fdd15a7ef5af",
   "asset": "as_lyuu8p",
   "shape": "portrait"
  },
  {
   "id": "afi411m",
   "sourceKey": "album9_5478a0b6be4667d236f5",
   "asset": "as_e1eege",
   "shape": "portrait"
  },
  {
   "id": "asfzm6y",
   "sourceKey": "album9_eb589f5b937495656618",
   "asset": "as_j4qk46",
   "shape": "portrait"
  },
  {
   "id": "ab4ae0d",
   "sourceKey": "album9_b9da7c8a4ba10dbe45d8",
   "asset": "as_3p2kik",
   "shape": "portrait"
  },
  {
   "id": "aei3xfi",
   "sourceKey": "album9_cad6ab9661bfb21dbb97",
   "asset": "as_72ovh2",
   "shape": "portrait"
  }
 ],
 "contact": {
  "navTitle": "طب ما نتعرف بقى!",
  "title": "طب ما نتعرف بقى!",
  "name": "Hossam Thomas",
  "bio": "أنا حسام، بس أغلب الناس تعرفني باسم توماس. بحب التصوير والتصميم وصناعة المحتوى، وأي حاجة فيها تجربة وتعلّم.",
  "cover": "",
  "profile": "",
  "links": [
   {
    "id": "lpf",
    "kind": "portfolio",
    "label": "أعمالي (بورتفوليو)",
    "url": "https://hosamthomas.github.io/portfolio.html"
   },
   {
    "id": "l2",
    "kind": "instagram",
    "label": "Instagram",
    "url": "https://www.instagram.com/hosamthomas"
   },
   {
    "id": "l1",
    "kind": "facebook",
    "label": "Personal Page",
    "url": "https://www.facebook.com/HossamThomas"
   },
   {
    "id": "l3",
    "kind": "whatsapp",
    "label": "WhatsApp",
    "url": "https://wa.me/201026488224"
   },
   {
    "id": "l4",
    "kind": "youtube",
    "label": "YouTube",
    "url": "https://www.youtube.com/@HosamThomas"
   },
   {
    "id": "l5",
    "kind": "tiktok",
    "label": "TikTok",
    "url": "https://www.tiktok.com/@hossam_thomas"
   },
   {
    "id": "lt75atd",
    "kind": "facebook",
    "label": "Public Page",
    "url": "https://www.facebook.com/7osamThomas"
   }
  ],
  "back": "ارجع للحكاية",
  "share": {
   "on": true,
   "title": "شارك الصفحة دي",
   "text": "ابعت صفحة التواصل لحد، أو خليه يمسح الكود.",
   "url": ""
  },
  "fab": {
   "on": true,
   "label": "حساباتي",
   "title": "حساباتي على السوشيال"
  }
 },
 "ui": {
  "menu": "القائمة",
  "next": "التالي",
  "prev": "السابق",
  "skipTyping": "اعرض الكل",
  "contactNav": "تواصل"
 },
 "assets": {
  "as_3nhbvt": "assets/u/2-as_3nhbvt-10.webp",
  "as_g6vp15": "assets/u/9-as_g6vp15-1.webp",
  "as_th0iu5": "assets/u/12-as_th0iu5-2.webp",
  "as_h26149": "assets/u/10-as_h26149-6.webp",
  "as_zc1zil": "assets/u/15-as_zc1zil-Gemini_Generated_Image_ye9xdqye9xdqye9x.webp",
  "as_51smhv": "assets/u/4-as_51smhv-11.webp",
  "as_4spisw": "assets/u/3-as_4spisw-8.webp",
  "as_dryvsy": "assets/u/6-as_dryvsy-7.webp",
  "as_hk48sc": "assets/u/11-as_hk48sc-9.webp",
  "as_f6s5v3": "assets/u/8-as_f6s5v3-5.webp",
  "as_u2cots": "assets/u/as_u2cots-hosamthomas-post-DKmyIgHoQv3.jpg",
  "as_b55v1d": "assets/u/as_b55v1d-VEXA_.ttf",
  "as_mgcv4b": "assets/u/as_mgcv4b-VEXA_ITALIC.ttf",
  "as_3kpspa": "assets/u/as_3kpspa-DG_BeboT.ttf",
  "as_zcl3zh": "assets/u/as_zcl3zh-DG_Bebo_B.ttf",
  "as_2kn1v1": "assets/u/1-as_2kn1v1-3.webp",
  "as_abpcql": "assets/u/5-as_abpcql-9.webp",
  "as_f0w8ob": "assets/u/7-as_f0w8ob-4.webp",
  "as_wo8z6c": "assets/u/13-as_wo8z6c-4.webp",
  "as_wt3jdx": "assets/u/14-as_wt3jdx-3.webp",
  "as_pd55uu": "assets/u/as_pd55uu-image-048256b6.jpg",
  "as_fq61t9": "assets/u/as_fq61t9-image-0815e10b.jpg",
  "as_xvvpfk": "assets/u/as_xvvpfk-image-0dc6c9d2.jpg",
  "as_3nxmfr": "assets/u/as_3nxmfr-image-0e5e1ac2.jpg",
  "as_ng03v0": "assets/u/as_ng03v0-image-1538757b.jpg",
  "as_j519zf": "assets/u/as_j519zf-image-159cf718.jpg",
  "as_chykf9": "assets/u/as_chykf9-image-15d60576.jpg",
  "as_4x9n83": "assets/u/as_4x9n83-image-250eb938.jpg",
  "as_xwyii2": "assets/u/as_xwyii2-image-27c473b5.jpg",
  "as_1477f1": "assets/u/as_1477f1-image-2ca043d0.jpg",
  "as_nnllci": "assets/u/as_nnllci-image-2eaf5cb0.jpg",
  "as_lzi0ml": "assets/u/as_lzi0ml-image-3df060ee.jpg",
  "as_0njwox": "assets/u/as_0njwox-image-3ee2905e.jpg",
  "as_mydzg0": "assets/u/as_mydzg0-image-4535ad62.jpg",
  "as_0g62j8": "assets/u/as_0g62j8-image-4bb49543.jpg",
  "as_smr5nk": "assets/u/as_smr5nk-image-50f7aa53.jpg",
  "as_r76bgf": "assets/u/as_r76bgf-image-559fbc43.jpg",
  "as_ay8899": "assets/u/as_ay8899-image-55d18c41.jpg",
  "as_z5ncdi": "assets/u/as_z5ncdi-image-5cb21368.jpg",
  "as_rmdxzg": "assets/u/as_rmdxzg-image-6bb09c26.jpg",
  "as_wevmh1": "assets/u/as_wevmh1-image-73a5468c.jpg",
  "as_su7f97": "assets/u/as_su7f97-image-7b8a1c72.jpg",
  "as_42zk88": "assets/u/as_42zk88-image-8af425d1.jpg",
  "as_poau9d": "assets/u/as_poau9d-image-8d48d0ce.jpg",
  "as_02xmnp": "assets/u/as_02xmnp-image-97cf53ec.jpg",
  "as_q61dqc": "assets/u/as_q61dqc-image-99871630.jpg",
  "as_uo4k3c": "assets/u/as_uo4k3c-image-a12e13a3.jpg",
  "as_3l07jf": "assets/u/as_3l07jf-image-a3defa62.jpg",
  "as_4biokq": "assets/u/as_4biokq-image-b19f1e77.jpg",
  "as_got2di": "assets/u/as_got2di-image-b2ececf5.jpg",
  "as_gnkbu6": "assets/u/as_gnkbu6-image-b6e080bc.jpg",
  "as_s47wey": "assets/u/as_s47wey-image-b76c54d1.jpg",
  "as_4fuewq": "assets/u/as_4fuewq-image-c079dc12.jpg",
  "as_rhf9ux": "assets/u/as_rhf9ux-image-c09afced.jpg",
  "as_anmvqy": "assets/u/as_anmvqy-image-c20f1fcc.jpg",
  "as_t8xw4x": "assets/u/as_t8xw4x-image-cd21d263.jpg",
  "as_dazens": "assets/u/as_dazens-image-ce953837.jpg",
  "as_lyuu8p": "assets/u/as_lyuu8p-image-cf0bc605.jpg",
  "as_e1eege": "assets/u/as_e1eege-image-e5f28c3c.jpg",
  "as_j4qk46": "assets/u/as_j4qk46-image-f363d36e.jpg",
  "as_3p2kik": "assets/u/as_3p2kik-image-f673d8fa.jpg",
  "as_72ovh2": "assets/u/as_72ovh2-image-f9e7cf8b.jpg"
 },
 "_v": 8
};
