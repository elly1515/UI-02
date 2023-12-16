/** @jsxImportSource @emotion/react */
import { useState } from "react"
import Image from "next/image"

import Text from "./Text"
import Background from "./Background"

import buttonUtilities from "../public/images/tokenmics/buttonUtilities.svg"
import buttonDistribution from "../public/images/tokenmics/buttonDistribution.svg"
import pieChartDistribution from "../public/images/tokenmics/pieChartDistribution.svg"
import pieChartUtilities from "../public/images/tokenmics/pieChartUtilities.svg"

const no = 5

function DataDescriptionBlock({
  className,
  bottom,
  left,
  top,
  right,
  text,
  percentage,
  resizedBottom,
  resizedLeft,
  resizedTop,
  resizedRight,
}) {
  return (
    <div
      css={{
        position: "absolute",
        bottom: bottom,
        left: left,
        top: top,
        right,
        "@media screen and (max-width: 600px)": {
          bottom: resizedBottom,
          left: resizedLeft,
          top: resizedTop,
          right: resizedRight,
        },
      }}
      className={className}
    >
      <Text.Description
        text={text}
        css={{
          color: "#FFFFFF",
        }}
      />
      <Text.SubTitle color={"#6CEBB5"} text={percentage} />
    </div>
  )
}
function DistributionPieChat({ img, className }) {
  return (
    <div
      className={className}
      css={{
        margin: "90px auto",
        display: "flex",
        justifyContent: "center",
        position: "relative",
        width: 363,
        height: 363,
        "@media screen and (max-width: 600px)": {
          width: 220,
          height: 220,
        },
      }}
    >
      <Image
        src={img}
        alt=""
        css={{ position: "relative", margin: "0 auto" }}
      />
      <div
        css={{
          width: "100%",
          height: "100%",
          position: "absolute",
        }}
      >
        <DataDescriptionBlock
          top={"-7%"}
          left={"20%"}
          text={"ME"}
          percentage={"15%"}
          resizedTop={"-15%"}
        />
        <DataDescriptionBlock
          bottom={"50%"}
          left={"-15%"}
          text={"Public Sale"}
          percentage={"20%"}
          resizedLeft={"-30%"}
          resizedBottom={"34%"}
          css={{
            "@media screen and (max-width: 500px)": {
              width: 37,
              left: "-18%",
            },
          }}
        />
        <DataDescriptionBlock
          bottom={0}
          left={"-4%"}
          text={"Private Sale"}
          percentage={"15%"}
          resizedBottom={"-20%"}
        />

        <DataDescriptionBlock
          bottom={"60%"}
          right={"-15%"}
          text={"Treasury"}
          percentage={"35%"}
          resizedBottom={"70%"}
        />
        <DataDescriptionBlock
          bottom={0}
          right={"-4%"}
          text={"Marketing"}
          percentage={"15%"}
          resizedBottom={"-20%"}
        />
      </div>
    </div>
  )
}

function Session05Tokenmics({ currentPageIndex }) {
  const moveActivateStatus = currentPageIndex === no
  const [isUtilitiesBtn, setIsUtilitiesBtn] = useState(true)

  return (
    <Background.Video no={no} css={{ position: "absolute" }}>
      <div
        css={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <div
          css={{
            width: "100%",
            animation: moveActivateStatus && "opacity-animation 1s linear",
          }}
        >
          <div
            css={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              top: "8%",

              animation:
                moveActivateStatus && "top-title-animation 1.2s linear",
              position: "absolute",
            }}
          >
            <Text.SessionSubject
              no={no}
              alignDirection={"center"}
              css={{
                margin: "0 auto 41px auto",
              }}
            />
          </div>
        </div>
        <div
          css={{
            width: "100%",

            animationDelay: "0.8s",

            animation:
              moveActivateStatus && "opacity-delay-animation 1s linear",
          }}
        >
          <div
            css={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              top: "30%",
              animation:
                moveActivateStatus && "top-content-animation 1.2s linear",
              position: "absolute",
            }}
          >
            <Image
              src={isUtilitiesBtn ? buttonUtilities : buttonDistribution}
              alt=""
              onClick={() => setIsUtilitiesBtn(!isUtilitiesBtn)}
              css={{
                cursor: "pointer",
                pointerEvents: "all",
              }}
            />
          </div>
        </div>
        <div
          css={{
            width: "100%",
            animation: moveActivateStatus && "opacity-animation 1s linear",
          }}
        >
          <div
            css={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              top: "32%",

              "@keyframes top-bottomContent-animation": {
                "0%": { top: "35%" },
                "20%": { top: "34%" },
                "50%": { top: "33%" },
                "100%": { top: "32%" },
              },
              animation:
                moveActivateStatus && "top-bottomContent-animation 1.2s linear",
              position: "absolute",
            }}
          >
            <DistributionPieChat
              img={isUtilitiesBtn ? pieChartUtilities : pieChartDistribution}
              css={{
                transition: "display 3s ease",
                transitionDelay: "12s",
              }}
            />
          </div>
        </div>
      </div>
    </Background.Video>
  )
}

export default Session05Tokenmics
