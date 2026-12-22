export type LegalBlock = { kind: "paragraph"; text: string } | { kind: "list"; items: string[] };
export type LegalSection = { title: string; blocks: LegalBlock[] };

export const privacySections: LegalSection[] = [
  {
    "title": "about versions of Curio",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "These documents cover Curio’s website and its account-based and phone-app features where available. The current website includes an anonymous guest receipt maker. References to accounts, Apple sign-in, journals, doodles, collections, taste readings, nearby-museum search and account settings apply only in versions that offer those features."
      }
    ]
  },
  {
    "title": "",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Curio is a private journal of the art you see. this page says what we keep, why, who helps us, and how you stay in charge. in short: your pieces are only yours, we don’t sell your data, and there are no ads."
      }
    ]
  },
  {
    "title": "what we keep",
    "blocks": [
      {
        "kind": "list",
        "items": [
          "your account: your email, or the private address Apple gives us if you sign in with Apple, plus your name, username and picture.",
          "your answers to the questions when you first opened Curio.",
          "your pieces: the photo, the artwork’s title, artist, year and medium, the museum, your rating, feelings, how long you stayed, the note on your receipt, your journal writing and your doodles, and when you visited.",
          "the pictures we make from them, like prints, and a smaller copy of each photo so lists load quickly.",
          "your choices, such as whether Curio may read your pieces, and your want-to-go museums and collections.",
          "a draft of a visit in progress stays on your phone until it is saved to your account."
        ]
      }
    ]
  },
  {
    "title": "who can see it",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "only you. every piece is private to its owner, and that is enforced in our database, not just in the app. people at Curio don’t look through your pieces. we would only look at your data if you ask us for help, or if the law makes us."
      }
    ]
  },
  {
    "title": "AI, and what we send",
    "blocks": [
      {
        "kind": "list",
        "items": [
          "to identify an artwork, the photo is sent to Google (to read any text in it and find matching images) and to Anthropic (to work out what it is). this is how Curio works, so it happens whenever you identify a piece. we send the photo and the museum name to help identify it: never your notes, journal or name. Google Vision hints are optional; if that service is unavailable, identification can continue with Anthropic.",
          "to write the readings of your taste, like your curator DNA, Curio may send your pieces and doodles to Anthropic. this happens only after you say yes. you can turn it off any time in settings, and your notes are never included.",
          "Anthropic says it does not use inputs or outputs from its commercial API to train models by default, unless you choose to allow this, such as by submitting feedback. Google says it uses Vision image content only to provide that service and does not use it to train or improve Cloud Vision. See https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training and https://docs.cloud.google.com/vision/docs/data-usage."
        ]
      }
    ]
  },
  {
    "title": "location",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "if you tap “near me” when looking for a museum, Curio asks your phone for your location once, to find places close by. we use it for that search, we don’t keep it, and a museum’s place on the map is the museum’s, never yours. you can say no and search by name instead."
      }
    ]
  },
  {
    "title": "camera and photos",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Curio asks for your camera or your photos only when you first need them, to take or choose a picture of an artwork, or to save a receipt to your Photos. it doesn’t look at the rest of your photo library."
      }
    ]
  },
  {
    "title": "sharing",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "apart from the processing described on this page, nothing is shared with other people unless you send it. when you share a receipt or card, save it to Photos, or send it to an Instagram story, you choose where it goes, and Curio hands that picture to the app you picked."
      }
    ]
  },
  {
    "title": "who helps us run Curio",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "these services handle data for us, only to run Curio:"
      },
      {
        "kind": "list",
        "items": [
          "Lovable Cloud: stores your account, pieces and photos, and hosts this website.",
          "Google: reads text in a photo and searches for matching images, and finds museums.",
          "Anthropic: identifies artworks and, with your yes, writes readings of your taste.",
          "Apple: if you sign in with Apple.",
          "we don’t sell your data, share it for ads, or track you across other apps and sites."
        ]
      }
    ]
  },
  {
    "title": "keeping it safe",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "your data travels encrypted, and your photos sit in private storage that only your account can open. no system is perfectly safe, but we take care and fix problems when we find them."
      }
    ]
  },
  {
    "title": "how long we keep it",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "as long as you have an account. delete a piece and it goes. delete your account, in settings, and we delete your account, your pieces and your photos from our systems, apart from anything we must keep by law and backups that clear out soon after."
      }
    ]
  },
  {
    "title": "your choices",
    "blocks": [
      {
        "kind": "list",
        "items": [
          "edit or delete any piece, your name and your picture, in the app.",
          "turn off Curio reading your pieces, in settings.",
          "delete your account and everything in it, in settings.",
          "ask us for a copy of your data, or anything else about it, at hello@curioreceipt.com.",
          "depending on where you live, you may have more rights over your data, such as correcting it or objecting to how it is used. write to us and we’ll help."
        ]
      }
    ]
  },
  {
    "title": "young people",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Curio is for people 13 and over. we don’t knowingly collect data from younger children. if you think a child has made an account, write to us and we’ll delete it."
      }
    ]
  },
  {
    "title": "changes",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "if we change this page we’ll change the date at the top, and tell you in the app or by email if the change matters."
      }
    ]
  },
  {
    "title": "contact",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "questions or requests: hello@curioreceipt.com"
      }
    ]
  },
  {
    "title": "website data and browser storage",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "On the guest website, we store your visitor name, museum and visit details, artwork fields and uploaded photos in Lovable Cloud to make your receipt. Downloading a receipt does not automatically delete this stored visit or its photos. For access or deletion requests, contact hello@curioreceipt.com."
      },
      {
        "kind": "paragraph",
        "text": "Your browser saves a guest session identifier and your visitor name so you can access your visit and log another museum without entering your name again. Your identification choice is saved for the current browser session. These are functional storage, separate from visitor analytics. You can clear them in your browser, but clearing the guest session identifier may prevent you from reopening an existing visit."
      },
      {
        "kind": "paragraph",
        "text": "Museum search uses a built-in museum list. When needed, your museum search text or museum name may be sent through Lovable’s AI Gateway to a Google Gemini model to suggest a museum or find its city and country. Your artwork notes and photos are not sent for that museum lookup."
      },
      {
        "kind": "paragraph",
        "text": "The website loads a font from Google Fonts. Your browser sends Google your IP address, the requested font URL, and request headers including your browser and operating system information and the referring page. Google says its Fonts API does not set or log cookies. See https://developers.google.com/fonts/faq/privacy."
      }
    ]
  },
  {
    "title": "website analytics and hosting cookie",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "We use Lovable’s visitor analytics to understand how the website performs. It uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify visitors. Lovable collects this data for us. Lovable’s privacy policy explains how it handles it: https://lovable.dev/privacy."
      },
      {
        "kind": "paragraph",
        "text": "It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year."
      },
      {
        "kind": "paragraph",
        "text": "We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn’t identify you."
      },
      {
        "kind": "paragraph",
        "text": "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days."
      }
    ]
  }
];

export const termsSections: LegalSection[] = [
  {
    "title": "about versions of Curio",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "These documents cover Curio’s website and its account-based and phone-app features where available. The current website includes an anonymous guest receipt maker. References to accounts, Apple sign-in, journals, doodles, collections, taste readings, nearby-museum search and account settings apply only in versions that offer those features."
      }
    ]
  },
  {
    "title": "",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "these terms are the agreement between you and the Curio team about using the Curio app and curioreceipt.com. by making an account or using Curio, you agree to them. if you don’t agree, please don’t use Curio."
      }
    ]
  },
  {
    "title": "1. what Curio is",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Curio turns your museum and gallery visits into keepsakes. you photograph an artwork, Curio tries to work out what it is, you rate it, write how it made you feel, and Curio prints a receipt-style picture of the visit. you can doodle on it, and your pieces build a collection that is only yours."
      }
    ]
  },
  {
    "title": "2. who can use Curio",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "you must be at least 13, or the minimum age to use an online service where you live if that is higher. if you are under 18, you confirm that a parent or guardian is okay with you using Curio."
      },
      {
        "kind": "paragraph",
        "text": "you need an account for account-based features; the website’s guest receipt maker can be used without one. if you have an account, you are responsible for what happens under it. keep your sign-in details to yourself and tell us at hello@curioreceipt.com if you think someone else has used your account."
      }
    ]
  },
  {
    "title": "3. your content",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "“your content” is the photos, ratings, notes, journal writing, doodles and anything else you put into Curio."
      },
      {
        "kind": "list",
        "items": [
          "you own it. we don’t take ownership of your content.",
          "you let us store it, process it and show it back to you, only so we can run Curio for you. that includes making receipts, doodle cards and collection cards, and smaller copies of your photos so the app loads quickly.",
          "it is private. in this version of Curio only you can see your pieces. we don’t show your content to other users.",
          "you are responsible for it. you promise you have the right to put it into Curio and that it doesn’t break the law or anyone else’s rights.",
          "you can take it away. delete a piece any time, or delete your whole account and data from settings."
        ]
      }
    ]
  },
  {
    "title": "4. how Curio uses AI",
    "blocks": [
      {
        "kind": "list",
        "items": [
          "identifying artworks. when you photograph an artwork, the photo is sent to outside services to work out what it is, who made it and where it hangs. they are Google, which reads any text in the photo and finds matching images, and Anthropic, which does the identifying. we send the photo and museum name for this, but not your notes, journal or name. Google Vision hints are optional and do not have to succeed for Anthropic identification to continue.",
          "it can be wrong. identifications are suggestions, and you can edit them. please check anything you care about.",
          "readings of your taste. your curator DNA and what you stop for use your pieces. the written parts of these use an outside AI service only if you say yes, and you can turn it off again in settings. if you say no, the rest of Curio works as normal. we never send your notes or journal writing.",
          "Anthropic says it does not use inputs or outputs from its commercial API to train models by default, unless you choose to allow this, such as by submitting feedback. Google says it uses Vision image content only to provide that service and does not use it to train or improve Cloud Vision. See https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training and https://docs.cloud.google.com/vision/docs/data-usage."
        ]
      }
    ]
  },
  {
    "title": "5. location",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Curio can use your phone’s location to suggest nearby museums, only when you ask it to. it is used to find places, and we don’t store where you are."
      }
    ]
  },
  {
    "title": "6. rules for using Curio",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "please don’t:"
      },
      {
        "kind": "list",
        "items": [
          "break the law or use Curio to harm anyone;",
          "put anything illegal, hateful or sexual involving minors into Curio, or anything that breaks someone’s privacy or intellectual property;",
          "photograph people in a way that breaks the law or a museum’s rules;",
          "try to break, overload, copy or reverse-engineer Curio, or get into accounts or data that aren’t yours;",
          "use bots or scraping without our written permission.",
          "if you break these rules we may remove content, or suspend or close your account."
        ]
      }
    ]
  },
  {
    "title": "7. museums and their rules",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "many museums and galleries have their own rules about photography, and you are responsible for following them. Curio isn’t connected to, endorsed by or sponsored by any museum or artist. artwork names, images and other works shown in Curio belong to their owners, and are shown only as part of your own personal record of a visit."
      }
    ]
  },
  {
    "title": "8. our work",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Curio, including the app, the designs, the receipt and card layouts, the name, the logo and the characters, belongs to us or the people who license it to us. we give you a personal, non-exclusive, non-transferable licence to use the app for yourself, not for business. you may share what you make with Curio, such as your own receipt or doodle card, but you can’t copy or sell our work."
      }
    ]
  },
  {
    "title": "9. ending things",
    "blocks": [
      {
        "kind": "list",
        "items": [
          "you can leave any time. delete your account and data from settings. we then delete your account, your pieces and your photos from our systems, apart from anything we must keep by law and copies in backups for a short time.",
          "we may suspend or end an account if you break these terms or the law, or if we stop offering Curio. we will try to give you notice where we can."
        ]
      }
    ]
  },
  {
    "title": "10. changes",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "we may change or stop parts of Curio. we may update these terms; when we do, we’ll change the date at the top and tell you in the app or by email for important changes. if you keep using Curio after a change, you accept the new terms."
      }
    ]
  },
  {
    "title": "11. no promises it’s perfect",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "Curio is provided “as is” and “as available”. we work hard to make it good, but we can’t promise it will always work, be free of errors or be available without a break, or that identifications and readings will be right. keep your own copy of anything precious: you can save your receipts and cards to your Photos."
      }
    ]
  },
  {
    "title": "12. limits on our responsibility",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "as far as the law allows, we aren’t responsible for indirect or consequential losses, lost data or lost profits from your use of Curio, and our total responsibility to you for anything to do with Curio is limited to what you paid us in the last 12 months, or US$50 if that is more. nothing here limits anything the law doesn’t let us limit, including responsibility for death or personal injury caused by our negligence, or for fraud."
      }
    ]
  },
  {
    "title": "13. Apple",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "if you use Curio on an iPhone, you also agree to Apple’s standard licensed-application terms. Apple isn’t responsible for Curio or for supporting it: questions and claims about Curio come to us, not Apple. Apple and its subsidiaries are third-party beneficiaries of these terms for your use of the app and can enforce them against you."
      }
    ]
  },
  {
    "title": "14. the law",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "these terms are governed by the laws that apply where the Curio team is based, without its conflict-of-laws rules. this doesn’t take away any rights you have under consumer protection laws where you live."
      }
    ]
  },
  {
    "title": "15. everything else",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "if a part of these terms can’t be enforced, the rest still applies. if we don’t enforce something straight away, we haven’t given it up. these terms and the privacy policy are the whole agreement between you and us about Curio."
      }
    ]
  },
  {
    "title": "16. contact",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "questions about these terms: hello@curioreceipt.com"
      }
    ]
  }
];
