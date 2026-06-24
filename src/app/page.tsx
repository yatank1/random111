import { getImageUrls, hasVideo } from "@/lib/getImages";
import LoveWebsiteClient from "@/components/LoveWebsiteClient";

export default function Home() {
  const imageData = {
    her: getImageUrls("her"),
    april18: getImageUrls("april18"),
    april19: getImageUrls("april19"),
    jan18: getImageUrls("jan18"),
    july23: getImageUrls("july23"),
    december25: getImageUrls("december25"),
    eyeUrl: "/api/img/eye/eye.jpeg",
    videos: {
      her: hasVideo("her") ? "/api/video/her" : null,
      april19: hasVideo("april19") ? "/api/video/april19" : null,
      july23: hasVideo("july23") ? "/api/video/july23" : null,
    },
  };

  return <LoveWebsiteClient imageData={imageData} />;
}
