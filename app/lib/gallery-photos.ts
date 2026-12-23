// Original photo dimensions (no cropping or stretching of the hero foreground).
// The gallery and home-page slideshow share this single collection.
export const galleryPhotos = [
  { src: "/bahce.jpg", width: 1536, height: 1152 },
  { src: "/bahce1.jpg", width: 694, height: 1536 },
  { src: "/bahce2.jpg", width: 694, height: 1536 },
  { src: "/bahce3-temiz.jpg", width: 924, height: 2048 },
  { src: "/bahce4.jpg", width: 1871, height: 840 },
  { src: "/balik.jpg", width: 693, height: 1536 },
  { src: "/balik1.jpg", width: 694, height: 1536 },
  { src: "/dükkan-önü.jpg", width: 924, height: 2048 },
  { src: "/kapı.jpg", width: 694, height: 1536 },
  { src: "/masa.jpg", width: 924, height: 2048 },
  { src: "/sardalye1.jpg", width: 924, height: 2048 },
  { src: "/teras.jpg", width: 692, height: 1536 },
  { src: "/teras1-temiz.jpg", width: 694, height: 1536 },
];

// Start with the widest garden image, then rotate through every other photo.
export const heroPhotos = [...galleryPhotos].sort((a,b) => {
  if (a.src === "/bahce4.jpg") return -1;
  if (b.src === "/bahce4.jpg") return 1;
  return 0;
});
