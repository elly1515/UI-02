/** @jsxImportSource @emotion/react */
import Image from "next/image"
import { useState } from "react"

import { useSpringCarousel } from "react-spring-carousel"

import Text from "./Text"
import Background from "./Background"
import Button from "./Button"

import blue_stone from "../public/images/heartGear/blue_stone.svg"
import green_stone from "../public/images/heartGear/green_stone.svg"
import orange_stone from "../public/images/heartGear/orange_stone.svg"
import red_stone from "../public/images/heartGear/red_stone.svg"
import yellow_stone from "../public/images/heartGear/yellow_stone.svg"

import sliderNext from "../public/images/heartGear/button/sliderNext.svg"
import sliderNextHover from "../public/images/heartGear/button/sliderNextHover.svg"
import sliderPre from "../public/images/heartGear/button/sliderPre.svg"
import sliderPreHover from "../public/images/heartGear/button/sliderPreHover.svg"

const items = [
  {
    num: 1,
    color: "red",
    img: red_stone,
    name: "Rage",
    description:
      "Rage guards us when someone wants to hurt us. It gives us the strength and aggression to help us overcome a stronger enemy.",
  },
  {
    num: 2,
    color: "blue",
    img: blue_stone,
    name: "Grief",
    description:
      "Grief is a personal experience. There is no right or wrong way to grieve. Your level of grief depends on many factors, including your personality and coping style, your life experiences, your beliefs, and what the loss means to you.",
  },
  {
    num: 3,
    color: "yellow",
    img: yellow_stone,
    name: "Serenity",
    description:
      "We need to slow down and focus our emotions and find inner peace. Because so many answers to the questions we worry about are often right in front of us, we must make time for our lives to stop and look for those answers.",
  },
  {
    num: 4,
    color: "orange",
    img: orange_stone,
    name: "Fear",
    description:
      "Fear also plays an important role in our life.If We don’t feel fear, then we wouldn't be able to protect ourselves from legitimate threats.",
  },
  {
    num: 5,
    color: "green",
    img: green_stone,
    name: "Trust",
    description:
      "Trust means believing in the good in people and everyone goes through life trying to be the best person they can be.",
  },
]

const no = 3
function StonesSlider({ screenWidth }) {
  const [activeItem, setActiveItem] = useState(3)
  const [animation, setAnimation] = useState(true)

  const {
    className,
    carouselFragment,
    slideToPrevItem,
    slideToNextItem,
    getCurrentActiveItem,
  } = useSpringCarousel({
    itemsPerSlide: screenWidth < 750 ? 3 : 5,
    disableGestures: true,
    withLoop: true,
    items: items.map((i) => ({
      id: i.num,
      name: i.name,
      description: i.description,
      renderItem: (
        <div
          css={{
            margin: "0 auto",
            minWidth: 86,
            height: "100%",
            display: "flex",
            justifyItems: "center",
            alignItems: "center",
          }}
        >
          <div
            css={{
              width: "100%",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              userSelect: "none",
            }}
          >
            {screenWidth > 749 ? (
              <Image
                draggable={false}
                src={i.img}
                alt=""
                height={
                  activeItem === i.num
                    ? 202
                    : (activeItem === 1 && i.num === 5) ||
                      (activeItem === 5 && i.num === 1) ||
                      i.num === activeItem + 1 ||
                      i.num === activeItem - 1
                    ? 148
                    : 86
                }
              />
            ) : (
              <Image
                draggable={false}
                src={i.img}
                alt=""
                height={
                  activeItem === i.num
                    ? "70%"
                    : (activeItem === 1 && i.num === 5) ||
                      (activeItem === 5 && i.num === 1) ||
                      i.num === activeItem + 1 ||
                      i.num === activeItem - 1
                    ? "100%"
                    : "70%"
                }
                width={"100%"}
              />
            )}
          </div>
        </div>
      ),
    })),
  })

  function handleSlideToPrevItem() {
    slideToPrevItem()
    handleSlide()
  }

  function handleSlideToNextItem() {
    slideToNextItem()
    handleSlide()
  }
  const activeItemObj = getCurrentActiveItem()

  function handleSlide() {
    const activeItemObj = getCurrentActiveItem()
    setActiveItem(
      activeItemObj.index + 3 > 5
        ? activeItemObj.index - 2
        : activeItemObj.index + 3
    )

    setAnimation(false)

    setTimeout(() => {
      setAnimation(true)
    }, 0)
  }

  return (
    <div
      className={className}
      css={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        minHeight: 220,
        pointerEvents: "all",
      }}
    >
      <div
        css={{
          margin: "0 auto",
          marginBottom: 50,
          width: 1130,
          minHeight: 220,
          alignItems: "center",
          overflow: "hidden",
          display: "flex",
          "@media screen and (max-width: 1190px)": {
            width: screenWidth - 40,
          },
          "@media screen and (max-width: 786px)": {
            width: screenWidth - 40,
            marginBottom: 43,
            minHeight: 100,
          },
        }}
      >
        {carouselFragment}
      </div>
      <div
        css={{
          padding: "0 80px",
          "@media screen and (max-width: 786px)": {
            padding: "0 110px",
          },
          "@media screen and (max-width: 486px)": {
            padding: "0 20px",
          },
        }}
      >
        <div css={{ margin: "0 auto", maxWidth: 833 }}>
          <div
            css={{
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              maxWidth: 559,
              marginBottom: 20,
              "@media screen and (max-width: 900px)": {
                justifyContent: "space-between",
              },
            }}
          >
            <Button.ImgContainer
              img={sliderPre}
              hoverImg={sliderPreHover}
              width={44}
              height={44}
              onClick={handleSlideToPrevItem}
              css={{
                display: "none",
                "@media screen and (max-width: 900px)": {
                  display: "block",
                },
              }}
            />
            <div
              css={{
                fontFamily: "Mohave",
                fontWeight: 600,
                fontSize: 20,
                LineHeight: "28px",
                letterSpacing: "0em",
                color: "white",
                textAlign: "center",
                "@keyframes opacity": {
                  "0%": {
                    opacity: 0,
                  },
                  "100%": {
                    opacity: 1,
                  },
                },
                visibility: animation ? "visible" : "hidden",
                animation: animation ? "opacity 5s ease" : "",
              }}
            >
              {items[activeItemObj.index].name}
            </div>
            <Button.ImgContainer
              img={sliderNext}
              hoverImg={sliderNextHover}
              width={44}
              height={44}
              onClick={handleSlideToNextItem}
              css={{
                display: "none",
                "@media screen and (max-width: 900px)": {
                  display: "block",
                },
              }}
            />
          </div>

          <div
            css={{
              width: "100%",
              display: "flex",
            }}
          >
            <Button.ImgContainer
              img={sliderPre}
              hoverImg={sliderPreHover}
              width={60}
              height={60}
              onClick={handleSlideToPrevItem}
              css={{
                "@media screen and (max-width: 900px)": {
                  display: "none",
                },
              }}
            />
            <div
              css={{
                maxWidth: 559,
                margin: "0 auto",
              }}
            >
              {/* <div
                css={{
                  width: "100%",
                  marginBottom: 17,
                  userSelect: "none",
                }}
              >
                <Image alt="" src={textAboveLineBar} draggable={false} />
              </div> */}
              <Text.TextUnderlineBar
                css={{
                  width: "100%",
                  marginBottom: 17,
                  userSelect: "none",
                }}
              />

              <Text.Description
                alignDirection={"center"}
                text={items[activeItemObj.index].description}
                css={{
                  textAlign: "center",
                  margin: "0 auto",
                  width: 535,
                  visibility: animation ? "visible" : "hidden",
                  animation: animation ? "opacity 5s ease" : "",
                  "@media screen and (max-width: 786px)": {
                    width: "100%",
                  },
                }}
              />
            </div>
            <Button.ImgContainer
              img={sliderNext}
              hoverImg={sliderNextHover}
              width={60}
              height={60}
              onClick={handleSlideToNextItem}
              css={{
                "@media screen and (max-width: 900px)": {
                  display: "none",
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function Session03HeartGear({ screenWidth, currentPageIndex }) {
  const moveActivateStatus = currentPageIndex === no
  return (
    <Background.Video no={no}>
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
              "@keyframes top-title-animation": {
                "0%": { top: "11%" },
                "20%": { top: "10%" },
                "50%": { top: "9%" },
                "100%": { top: "8%" },
              },
              animation: moveActivateStatus && "top-title-animation 1s linear",
              position: "absolute",
            }}
          >
            <Text.SessionSubject
              no={no}
              alignDirection={"center"}
              css={{
                margin: "0 auto",
              }}
            />
            <div
              css={{
                fontFamily: "Mohave",
                fontWeight: 400,
                fontSize: 13,
                LineHeight: "20px",
                textAlign: "center",
                color: "#939393",
                margin: "0 auto",
                "@media screen and (max-width: 680px)": {
                  width: 296,
                  padding: "10px 20px 0 20px",
                },
              }}
            >
              The lost five hearts represent five different moods. They are the
              most innocent states of the human race
            </div>
          </div>
        </div>

        {/* </div> */}
        <div
          css={{
            backgroundColor: "blue",
            width: "100%",
            "@keyframes test-opacity-animation": {
              "0%": { opacity: "0%" },
              "20%": { opacity: "0%" },
              "50%": { opacity: "20%" },
              "100%": { opacity: "100%" },
            },
            animationDelay: "0.8s",
            animation:
              moveActivateStatus && "opacity-delay2-animation 1.8s linear",
          }}
        >
          <div
            css={{
              animationDelay: "0.8s",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              top: "32%",
              animationDelay: "20s",
              animation:
                moveActivateStatus && "top-bottomContent-animation 1.2s linear",
              position: "absolute",
              "@media screen and (max-width: 720px)": {
                top: "44%",
                "@keyframes top-content-animation3": {
                  "0%": { top: "47%" },
                  "20%": { top: "46%" },
                  "50%": { top: "45%" },
                  "100%": { top: "44%" },
                },
                animation:
                  moveActivateStatus && "top-content-animation3 1.2s linear",
              },
              "@media screen and (max-width: 380px)": {
                top: "41%",
                "@keyframes top-content-animation2": {
                  "0%": { top: "44%" },
                  "20%": { top: "43%" },
                  "50%": { top: "42%" },
                  "100%": { top: "41%" },
                },
                animation:
                  moveActivateStatus && "top-content-animation2 1.2s linear",
              },
            }}
          >
            <StonesSlider screenWidth={screenWidth} />
          </div>
        </div>
      </div>
    </Background.Video>
  )
}

export default Session03HeartGear
