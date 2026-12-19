// ===== Everything personal lives here. Replace files in /public with the same names, or change paths. =====
export const CONFIG = {
  monthsary: '121126', // MMDDYY passcode
  wrongMessage: 'MEOW? NOT QUITE — TRY AGAIN 🐾',
  letter: `My Madam Baby,

One month with you, and I still smile at every message, every call, every little plan we make for the day we finally close the distance.

Thank you for being patient, soft and brave with me. You make ordinary days feel like favorite songs.

Happy 1st Monthsary. This is only the first of many, and I choose you, today and every day.

Forever yours,
Arnulfo`,
  song: { title: 'Best Part', artist: 'Daniel Caesar & H.E.R.', src: '/audio/best-part.mp3', cover: '/images/album/best-part-cover.jpg' },
  memories: [1, 2, 3, 4, 5, 6].map((n) => ({ src: `/images/memories/memory-${n}.jpg`, caption: `Memory ${n}` })),
  her: [
    { src: '/images/flowers/her-smile.jpg', caption: 'Your smile' },
    { src: '/images/flowers/her-laugh.jpg', caption: 'Your laugh' },
    { src: '/images/flowers/just-you.jpg', caption: 'Just you' },
    { src: '/images/flowers/myfavorite-view.jpg', caption: 'My favorite view' },
    { src: '/images/flowers/always-you.jpg', caption: 'Always you' },
  ],
  finalPhoto: '', // e.g. '/images/background/couple.jpg'
  welcomeTitle: 'HEY BABY!',
  finalTitle: 'Happy 1st Monthsary, Madam Baby',
  finalSubtitle: 'THANK YOU FOR MAKING MY DAYS BRIGHTER AND MY HEART HAPPIER',
}
