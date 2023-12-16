/** @jsxImportSource @emotion/react */
import Image from "next/image"

import Text from "../components/Text"
import Background from "./Background"

import decorationImg from "../public/images/about/decorationImg.svg"

const decorationImgLeft = decorationImg

const no = 2
const Session02RobotBlueprint = ({ currentPageIndex, scrollRef }) => {
  const pageActivate = currentPageIndex === no
  return (
    <Background.Img currentPageIndex={currentPageIndex} no={no}>
      <div
        css={{
          "@keyframes opacity-delay-animation": {
            "0%": { opacity: 0 },
            "20%": { opacity: 0.1 },
            "50%": { opacity: 0.2 },
            "80%": { opacity: 0.7 },
            "100%": { opacity: 1 },
          },
          animation: pageActivate && "opacity-delay-animation 1s linear",
        }}
      >
        <div
          css={{
            animation: pageActivate && "top-animation 1.2s linear",
            left: "20%",
            position: "absolute",
            top: "30%",
            width: 400,
            marginRight: 40,

            "@media screen and (max-width: 1440px)": {
              left: "50%",
              top: "10%",
              "@keyframes top-higher-animation": {
                "0%": { top: "15%" },
                "20%": { top: "14%" },
                "50%": { top: "13%" },
                "100%": { top: "10%" },
              },
              animation: pageActivate && "top-higher-animation 1.2s linear",
            },
            "@media screen and (max-width: 768px)": {
              right: 0,
              left: "auto",
            },

            "@media screen and (max-width: 550px)": {
              right: -80,
            },
            "@media screen and (max-width: 380px)": {
              right: -150,
            },
          }}
        >
          <Image src={decorationImgLeft} alt="" />
        </div>
      </div>
      <div
        css={{
          animation: pageActivate && "opacity-animation 1s linear",
        }}
      >
        <Text.SessionTextBlock
          no={no}
          alignDirection={"left"}
          css={{
            right: "20%",
            position: "absolute",
            top: "30%",

            animation: pageActivate && "top-animation 1.2s linear",
            "@media screen and (max-width: 1440px)": {
              left: 144,
            },

            "@media screen and (max-width: 768px)": {
              left: 110,
            },
            "@media screen and (max-width: 750px)": {
              left: 20,
            },
          }}
        />
      </div>
    </Background.Img>
  )
}

export default Session02RobotBlueprint
