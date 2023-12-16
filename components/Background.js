/** @jsxImportSource @emotion/react */
import Image from "next/image"

import robotBlueprintBg from "../public/images/background/robotBlueprintBg.png"
import bg from "../public/images/team/bg.png"
import mintingPageLandscape from "../public/images/background/mintingPageLandscape.png"

const srcList = {
  0: mintingPageLandscape,
  1: "/bgVideo/about.mp4",
  2: robotBlueprintBg,
  3: "/bgVideo/heartGear.mp4",
  4: bg,
  5: "/bgVideo/tokenomics.mp4",
  6: "/bgVideo/roadMap.mp4",
  7: "/bgVideo/faq.mp4",
}

function BackgroundImg({ children, currentPageIndex, no }) {
  return (
    <div
      css={{
        height: "100%",
        overflow: "hidden",
      }}
    >
      <div
        css={{
          height: "100%",
          width: "100vw",
          margin: "0 auto",
          backgroundColor: "#000000",
          "& > span": {
            height: "100%!important",
          },
          overflow: "hidden",
          position: "relative",
          transform: currentPageIndex === no ? "scale(1)" : "scale(1.08)",
          transition: "0.5s ease-out",
          transitionDelay: "0.8s",
        }}
      >
        <Image
          alt=""
          src={srcList[no]}
          layout="responsive"
          objectFit="cover"
          priority
          css={{
            position: "absolute",
          }}
        />
      </div>
      {children}
    </div>
  )
}

function BackgroundVideo({ className, no, children }) {
  return (
    <div
      className={className}
      css={{
        height: "100%",
      }}
    >
      <div
        css={{
          height: "100%",
          width: "100vw",
          margin: "0 auto",
          "& > span": {
            height: "100%!important",
          },
          overflow: "hidden",
          position: "relative",
        }}
      >
        <video
          playsInline
          autoPlay={true}
          muted
          loop
          src={srcList[no]}
          css={{
            width: "100vw",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            transform: "translate( -50%, -50%)",
            top: "50%",
            left: "50%",
          }}
        />
        {children}
      </div>
    </div>
  )
}

const Background = {
  Img: BackgroundImg,
  Video: BackgroundVideo,
}

export default Background
