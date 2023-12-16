/** @jsxImportSource @emotion/react */
import Image from "next/image"

import { useState } from "react"
import { useSpringCarousel } from "react-spring-carousel"

import Text from "./Text"
import Background from "./Background"
import Button from "./Button"

import activatedPoint from "../public/images/roadMap/activatedPoint.svg"
import point from "../public/images/roadMap/point.svg"
import sliderNext from "../public/images/heartGear/button/sliderNext.svg"
import sliderNextHover from "../public/images/heartGear/button/sliderNextHover.svg"
import sliderPre from "../public/images/heartGear/button/sliderPre.svg"
import sliderPreHover from "../public/images/heartGear/button/sliderPreHover.svg"
import sliderPreInactive from "../public/images/heartGear/button/sliderPreInactive.svg"
import sliderNextInactive from "../public/images/heartGear/button/sliderNextInactive.svg"

const ACTIVATED_PHASE_ID = 1
const phases = [
  {
    id: 1,
    text: "Fundraising A total supply of 1 Billion of $METHA token would be released in Q3. Money raised would be allocated for movie and game production.",
  },
  {
    id: 2,
    text: "Launch of NFT Genesis Collection The 5 hearts, in ERC-1155 standard, will be available to mint after our token launch. Collecting this collection will unlock exclusive benefits in later phases.",
  },
  {
    id: 3,
    text: "Launch of METHA Robot NFT Collection The Series A robot NFT collection is contributed with thousands of unique METHA robots generated from over 200+ design traits.",
  },
  {
    id: 4,
    text: "Launch of METHA Robot NFT Collection The Series A robot NFT collection is contributed with thousands of unique METHA robots generated from over 200+ design traits.",
  },
  {
    id: 5,
    text: "Launch of METHA Robot NFT Collection The Series A robot NFT collection is contributed with thousands of unique METHA robots generated from over 200+ design traits.",
  },
]

const phaseLength = phases.length
const no = 6

function CarouselItem({ text, activation, no }) {
  return (
    <div
      css={{
        margin: "0 auto",
        width: 412,
        display: "flex",
        flexDirection: "column",
        alignContent: "center",
        "@media screen and (max-width: 480px)": {
          width: 315,
        },
        "@media screen and (max-width: 375px)": {
          width: 280,
        },
      }}
    >
      <div
        css={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: 91,
          // backgroundColor: "#FF5733",
          userSelect: "none",
        }}
      >
        <Text.SubTitle
          textAlign={"center"}
          text={`Phase ${no}`}
          css={{
            marginBottom: 20,
          }}
        />

        <Image
          src={activation ? activatedPoint : point}
          alt=""
          width={44}
          height={44}
          draggable={false}
        />
      </div>

      <Text.Description
        text={text}
        textAlign={"center"}
        css={{ paddingTop: 20 }}
      />
    </div>
  )
}

function Session06RoadMap({ currentPageIndex }) {
  const moveActivateStatus = currentPageIndex === no
  const [activeItem, setActiveItem] = useState(null)
  const {
    carouselFragment,
    useListenToCustomEvent,
    slideToPrevItem,
    slideToNextItem,
  } = useSpringCarousel({
    items: phases.map((i) => ({
      id: i.id,
      renderItem: (
        <CarouselItem
          text={i.text}
          no={i.id}
          activation={i.id === ACTIVATED_PHASE_ID}
        />
      ),
    })),
  })

  useListenToCustomEvent((event) => {
    if (event.eventName === "onSlideStartChange") {
      console.log(event.nextItem)
      setActiveItem(event.nextItem.id)
    }
  })

  return (
    <Background.Video no={6}>
      <div
        css={{
          pointerEvents: "none",
          width: "100%",
          height: "100%",
          zIndex: currentPageIndex === 6 ? 1 : 0,
          position: "absolute",
          boxShadow: "inset -50px 0px 67px 0px rgba(0,0,0,0.8)",
          "@media screen and (max-width: 1024px)": {
            boxShadow: "inset -40px 0px 37px 0px rgba(0,0,0,0.8)",
          },
          "@media screen and (max-width: 480px)": {
            boxShadow: "inset -20px 0px 27px 0px rgba(0,0,0,0.8)",
          },
        }}
      />
      <div
        css={{
          pointerEvents: "none",
          width: "100%",
          height: "100%",
          zIndex: currentPageIndex === 6 ? 1 : 0,
          position: "absolute",
          boxShadow: "inset 50px 0px 67px 0px rgba(0,0,0,0.8)",
          "@media screen and (max-width: 1024px)": {
            boxShadow: "inset 40px 0px 37px 0px rgba(0,0,0,0.8)",
          },
          "@media screen and (max-width: 480px)": {
            boxShadow: "inset 20px 0px 27px 0px rgba(0,0,0,0.8)",
          },
        }}
      />
      <div
        css={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          animation: moveActivateStatus && "opacity-animation 1s linear",
        }}
      >
        <Text.SessionSubject
          no={no}
          alignDirection={"left"}
          css={{
            top: "8%",
            animation: moveActivateStatus && "top-title-animation 1.2s linear",
            position: "absolute",
            margin: "0 auto",
            width: "100%",
            position: "absolute",

            paddingLeft: 280,
            "@media screen and (max-width: 1024px)": {
              padding: "0 144px",
            },
            "@media screen and (max-width: 768px)": {
              padding: "20px 114px",
              // top: 80,
            },

            "@media screen and (max-width: 480px)": {
              padding: "20px",
            },
          }}
        />

        <div
          css={{
            width: "100%",
            paddingLeft: 250,
            paddingTop: 36,
            "@media screen and (max-width: 1024px)": {
              paddingLeft: 114,
            },
            "@media screen and (max-width: 768px)": {
              paddingLeft: 84,
            },
            "@media screen and (max-width: 590px)": {
              paddingLeft: 0,
            },
            "@media screen and (max-width: 480px)": {
              paddingTop: 56,
            },
            "@media screen and (max-width: 375px)": {
              paddingTop: 60,
            },
            "@media screen and (max-width: 370px)": {
              paddingTop: 40,
            },
          }}
        >
          <div
            css={{
              width: 472,
              cursor: "move",
              cursor: "grab",
              "@media screen and (max-width: 590px)": {
                width: "100vw",
              },
            }}
          >
            {carouselFragment}
          </div>
        </div>

        <div
          css={{
            width: "100%",
            position: "absolute",
            top: "70%",
            display: "flex",
            "@media screen and (max-width: 480px)": {
              top: "75%",
            },
          }}
        >
          <div
            css={{
              width: 168,
              display: "flex",
              justifyContent: "space-between",
              margin: "0 auto",
              "@media screen and (max-width: 480px)": {
                width: 120,
              },
            }}
          >
            <Button.ImgContainer
              img={activeItem === 1 ? sliderPreInactive : sliderPre}
              hoverImg={activeItem === 1 ? sliderPreInactive : sliderPreHover}
              width={48}
              height={48}
              onClick={slideToPrevItem}
              css={{
                cursor: activeItem === 1 ? "not-allowed" : "pointer",
                "@media screen and (max-width: 480px)": {
                  width: 44,
                  height: 44,
                },
              }}
            />
            <Button.ImgContainer
              img={activeItem === phaseLength ? sliderNextInactive : sliderNext}
              hoverImg={
                activeItem === phaseLength
                  ? sliderNextInactive
                  : sliderNextHover
              }
              width={48}
              height={48}
              onClick={slideToNextItem}
              css={{
                cursor: activeItem === phaseLength ? "not-allowed" : "pointer",
                "@media screen and (max-width: 480px)": {
                  width: 44,
                  height: 44,
                },
              }}
            />
          </div>
        </div>
      </div>
    </Background.Video>
  )
}

export default Session06RoadMap
