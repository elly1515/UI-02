/** @jsxImportSource @emotion/react */
import { React, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"

import FrameMidProgress from "./FrameMidProgress"
import Button from "./Button"

import topLeftCorner from "../public/images/outFrame/topLeftCorner.svg"
import topRightCorner from "../public/images/outFrame/topRightCorner.svg"

import midTopLeft from "../public/images/outFrame/midTopLeft.svg"
import midTopLogo from "../public/images/outFrame/midTopLogo.svg"
import midTopRight from "../public/images/outFrame/midTopRight.svg"

import bottomLeftCorner from "../public/images/outFrame/bottomLeftCorner.svg"
import bottomRightCorner from "../public/images/outFrame/bottomRightCorner.svg"

import bottomLeft from "../public/images/outFrame/bottomLeft.svg"
import bottomRight from "../public/images/outFrame/bottomRight.svg"
import bottomMid from "../public/images/outFrame/bottomMid.svg"
import bottomMidWhole from "../public/images/outFrame/bottomMidWhole.svg"

import leftMid from "../public/images/outFrame/leftMid.svg"
import rightMid from "../public/images/outFrame/rightMid.svg"

import left from "../public/images/mobileNavigationBar/navBar/left.png"
import mid from "../public/images/mobileNavigationBar/navBar/mid.png"
import right from "../public/images/mobileNavigationBar/navBar/right.png"
import menuClose from "../public/images/mobileNavigationBar/menuClose.svg"
import menuOpen from "../public/images/mobileNavigationBar/menuOpen.svg"

import session01 from "../public/images/mobileNavigationBar/session01.svg"
import session01Hover from "../public/images/mobileNavigationBar/session01Hover.svg"
import session02 from "../public/images/mobileNavigationBar/session02.svg"
import session02Hover from "../public/images/mobileNavigationBar/session02Hover.svg"
import session03 from "../public/images/mobileNavigationBar/session03.svg"
import session03Hover from "../public/images/mobileNavigationBar/session03Hover.svg"
import session04 from "../public/images/mobileNavigationBar/session04.svg"
import session04Hover from "../public/images/mobileNavigationBar/session04Hover.svg"
import session05 from "../public/images/mobileNavigationBar/session05.svg"
import session05Hover from "../public/images/mobileNavigationBar/session05Hover.svg"
import session06 from "../public/images/mobileNavigationBar/session06.svg"
import session06Hover from "../public/images/mobileNavigationBar/session06Hover.svg"
import session07 from "../public/images/mobileNavigationBar/session07.svg"
import session07Hover from "../public/images/mobileNavigationBar/session07Hover.svg"

import discordGreen from "../public/images/mobileNavigationBar/socialMedia/discordGreen.svg"
import discordGrey from "../public/images/mobileNavigationBar/socialMedia/discordGrey.svg"
import mediumGreen from "../public/images/mobileNavigationBar/socialMedia/mediumGreen.svg"
import mediumGrey from "../public/images/mobileNavigationBar/socialMedia/mediumGrey.svg"
import openseaGreen from "../public/images/mobileNavigationBar/socialMedia/openseaGreen.svg"
import openseaGrey from "../public/images/mobileNavigationBar/socialMedia/openseaGrey.svg"
import telegramGreen from "../public/images/mobileNavigationBar/socialMedia/telegramGreen.svg"
import telegramGrey from "../public/images/mobileNavigationBar/socialMedia/telegramGrey.svg"
import twitterGreen from "../public/images/mobileNavigationBar/socialMedia/twitterGreen.svg"
import twitterGrey from "../public/images/mobileNavigationBar/socialMedia/twitterGrey.svg"
import uniswapGreen from "../public/images/mobileNavigationBar/socialMedia/uniswapGreen.svg"
import uniswapGrey from "../public/images/mobileNavigationBar/socialMedia/uniswapGrey.svg"

const sessionList = [
  {
    img: session01,
    hoverImg: session01Hover,
    name: "About",
    refName: "session00Minting",
  },
  {
    img: session02,
    hoverImg: session02Hover,
    name: "Robot blueprint",
    refName: "session02RobotBlueprint",
  },
  {
    img: session03,
    hoverImg: session03Hover,
    name: "Heart Gear",
    refName: "session03HeartGear",
  },
  {
    img: session04,
    hoverImg: session04Hover,
    name: "Team",
    refName: "",
  },
  {
    img: session05,
    hoverImg: session05Hover,
    name: "Tokenomic",
    refName: "Session05Tokenmics",
  },
  {
    img: session06,
    hoverImg: session06Hover,
    name: "Roadmap",
    refName: "session06RoadMap",
  },
  {
    img: session07,
    hoverImg: session07Hover,
    name: "FAQ",
    refName: "",
  },
]

const socialMediaList = [
  {
    name: "discord",
    img: discordGrey,
    hoverImg: discordGreen,
    link: "https://en.wikipedia.org/wiki/Next.js",
  },
  {
    name: "medium",
    img: mediumGrey,
    hoverImg: mediumGreen,
    link: "https://en.wikipedia.org/wiki/Next.js",
  },
  {
    name: "twitter",
    img: twitterGrey,
    hoverImg: twitterGreen,
    link: "https://en.wikipedia.org/wiki/Next.js",
  },
  {
    name: "opensea",
    img: openseaGrey,
    hoverImg: openseaGreen,
    link: "https://en.wikipedia.org/wiki/Next.js",
  },
  {
    name: "telegram",
    img: telegramGrey,
    hoverImg: telegramGreen,
    link: "https://en.wikipedia.org/wiki/Next.js",
  },
  {
    name: "uniswap",
    img: uniswapGrey,
    hoverImg: uniswapGreen,
    link: "https://en.wikipedia.org/wiki/Next.js",
  },
]
const FrameBlankFiller = ({ className, height }) => {
  return (
    <div
      className={className}
      css={{
        display: "flex",
        flex: "1 1 0",
        background: "#282A2B",
        height: height ? height : 20,
      }}
    />
  )
}

const MobileNavigationBar = ({ className, openMenu, onOpen }) => {
  return (
    <div
      className={className}
      css={{
        pointerEvents: "none",
        position: "absolute",
        height: "100vh",
        left: 0,
        right: 0,
      }}
    >
      <div
        className={className}
        css={{
          zIndex: 3,
          width: "100vw",
          height: 50,
          display: "flex",
        }}
      >
        <Image alt="" src={left} width={130} height={50} />
        <FrameBlankFiller height={50} />
        <Image alt="" src={mid} width={93} height={50} />
        <FrameBlankFiller height={50} />
        <div
          css={{
            width: 130,
            height: 50,
            position: "relative",
          }}
        >
          <Image
            alt=""
            src={right}
            width={130}
            height={50}
            css={{ position: "relative" }}
          />
          <div
            css={{
              pointerEvents: "initial",
              position: "absolute",
              top: 12,
              right: 21,
              cursor: "pointer",
              width: 40,
              height: 40,
              "@media screen and (max-width: 486px)": {
                width: 28,
                height: 28,
              },
            }}
            onClick={() => onOpen(!openMenu)}
          >
            <Image alt="" src={menuOpen} width={32} height={32} />
          </div>
        </div>
      </div>
    </div>
  )
}
const MenuSessionBtn = ({ img, hoverImg, text, onScrollTo }) => {
  const [isTransparent, setTransparent] = useState(true)
  return (
    <div
      css={{
        display: "flex",
        alignItems: "center",
        marginBottom: 24,
        "@media screen and (max-width: 480px)": {
          marginBottom: 16,
        },
      }}
      onClick={onScrollTo}
    >
      <div
        css={{
          cursor: "pointer",
          userSelect: "none",
          display: "flex",
          alignItems: "center",
          color: isTransparent ? "white" : "#6CEBB5",
        }}
        onMouseEnter={() => setTransparent(!isTransparent)}
        onMouseLeave={() => setTransparent(!isTransparent)}
      >
        <div
          css={{
            width: 43,
            height: 48,
            display: "flex",
            "@media screen and (max-width: 480px)": {
              width: 24,
              height: 26,
            },
            "@media screen and (max-width: 375px)": {
              width: 16,
              height: 24,
            },
          }}
        >
          <Image
            alt=""
            src={isTransparent ? img : hoverImg}
            draggable={false}
          />
        </div>

        <div
          css={{
            fontFamily: "NostromoRegular",
            fontSize: 40,
            fontWeight: 500,
            lineHeight: "54px",
            letterSpacing: "0em",
            marginLeft: 28,
            textTransform: "capitalize",
            "@media screen and (max-width: 480px)": {
              marginLeft: 16,
              fontSize: 28,
              lineHeight: "38px",
            },
            "@media screen and (max-width: 375px)": {
              marginLeft: 12,
              fontSize: 24,
              lineHeight: "32px",
            },
          }}
        >
          {text}
        </div>
      </div>
    </div>
  )
}

const HamburgerMenu = ({ openMenu, onOpen, onScroll }) => {
  return (
    <div
      css={{
        zIndex: 10,
        height: "100vh",
        width: "100vw",
        display: "flex",
        position: "absolute",
        backgroundColor: "black",
        flexDirection: "column",
        color: "white",
        float: "right",
        transition: "margin 1s ease",
        marginLeft: openMenu ? "0" : "100%",
        paddingRight: 80,
        paddingLeft: 280,
        paddingTop: "5%",
        "@media screen and (max-width: 1440px)": {
          paddingLeft: 144,
        },
        "@media screen and (max-width: 786px)": {
          paddingLeft: 110,
        },
        "@media screen and (max-width: 486px)": {
          padding: "21px 20px 0 20px",
        },
      }}
    >
      <div>
        <div
          css={{
            width: "100%",
            display: "flex",
            justifyContent: "end",
            marginBottom: 40,
            "@media screen and (max-width: 486px)": {
              marginBottom: 76,
            },
          }}
        >
          <div
            css={{
              cursor: "pointer",
              width: 40,
              height: 40,
              "@media screen and (max-width: 486px)": {
                width: 28,
                height: 28,
              },
            }}
            onClick={() => onOpen(!openMenu)}
          >
            <Image alt="" src={menuClose} />
          </div>
        </div>
        {sessionList.map((s, i) => (
          <MenuSessionBtn
            key={i}
            img={s.img}
            hoverImg={s.hoverImg}
            text={s.name}
            onScrollTo={() => {
              onScroll(i + 1)
              onOpen(!openMenu)
            }}
          />
        ))}
      </div>

      <div
        css={{
          height: "100%",
          maxHeight: 59,
          "@media screen and (max-width: 480px)": {
            flex: "1 1 0",
          },
        }}
      />
      <div
        css={{
          "@media screen and (max-width: 480px)": {
            marginBottom: 30,
          },
        }}
      >
        <div
          css={{
            display: "flex",
            marginBottom: 25,
          }}
        >
          {socialMediaList.map((s, i) => (
            <Link href={s.link} key={i}>
              <a>
                <Button.ImgContainer
                  img={s.img}
                  hoverImg={s.hoverImg}
                  width={32}
                  height={32}
                  css={{
                    marginRight: 16,
                  }}
                />
              </a>
            </Link>
          ))}
        </div>

        <div
          css={{
            width: 229,
            fontFamily: "Mohave",
            fontSize: 13,
            fontWeight: 400,
            lineHeight: "20px",
            letterSpacing: "0em",
            textAlign: "left",
            color: "#606060",
          }}
        >
          $METHA Smart Contract (ERC-20): 0x1111111111111 NFT Smart Contract
          (ERC-721A): 0x1111111111
        </div>
      </div>
    </div>
  )
}
const FILLER_COLOR = "#282A2B"
const DesktopOuterFrame = ({ className, completed, onOpen, openMenu }) => {
  return (
    <div className={className}>
      <div
        css={{
          zIndex: 3,
          position: "absolute",
          right: 35,
          top: 15,
          cursor: "pointer",
          width: 40,
          height: 40,
          userSelect: "none",
          "@media screen and (max-width: 486px)": {
            width: 28,
            height: 28,
          },
        }}
        onClick={() => onOpen(!openMenu)}
      >
        <Image alt="" src={menuOpen} draggable={false} />
      </div>
      {/* </div> */}
      <div
        css={{
          pointerEvents: "none",
          display: "flex",
          flexDirection: "column",
          position: "absolute",
          height: "100vh",
          left: 0,
          right: 0,
        }}
      >
        {/* TOP */}
        <div
          css={{
            display: "flex",
            width: "100%",
            top: 0,
            height: 261,
          }}
        >
          <div
            css={{
              marginLeft: -3,
              width: 194,
              height: 261,
              userSelect: "none",
            }}
          >
            <Image alt="" src={topLeftCorner} draggable={false} />
          </div>
          <FrameBlankFiller css={{ margin: "0 -2px 0 -2px" }} />

          {/* logo */}
          <div
            css={{
              width: 16,
              height: 38,
              userSelect: "none",
            }}
          >
            <Image alt="" src={midTopLeft} draggable={false} />
          </div>
          <FrameBlankFiller
            height={38}
            css={{ maxWidth: 24, margin: "0 -2px 0 -2px" }}
          />
          <div
            css={{
              width: 124,
              height: 45,
              userSelect: "none",
            }}
          >
            <Image alt="" src={midTopLogo} draggable={false} />
          </div>
          <FrameBlankFiller
            height={38}
            css={{ maxWidth: 22, margin: "0 -2px 0 -2px" }}
          />
          <div
            css={{
              width: 16,
              height: 38,
              userSelect: "none",
            }}
          >
            <Image alt="" src={midTopRight} draggable={false} />
          </div>
          {/*  logo */}
          <FrameBlankFiller css={{ margin: "0 -2px 0 -2px" }} />
          <div
            css={{
              marginRight: -3,
              width: 192,
              height: 272,
              userSelect: "none",
            }}
          >
            <Image alt="" src={topRightCorner} draggable={false} />
          </div>
        </div>

        {/* MID */}

        <div
          css={{
            // backgroundColor: "yellow",
            flex: "1 1 0",
            display: "flex",
            margin: "-6px -1px -6px -1px",
          }}
        >
          <div
            css={{
              display: "flex",
              flexDirection: "column",
              width: 52,
            }}
          >
            <div
              css={{
                flex: "1 1 0",
                backgroundColor: FILLER_COLOR,
                margin: "-2px 0",
              }}
            />
            <FrameMidProgress.Left completed={completed} />
            <div
              css={{
                flex: "1 1 0",
                backgroundColor: FILLER_COLOR,
                margin: "-2px 0",
              }}
            />
          </div>
          <div css={{ flex: "1 1 0" }} />
          <div
            css={{
              width: 74,
              display: "flex",
              alignItems: "end",
              flexDirection: "column",
            }}
          >
            <div
              css={{
                flex: "1 1 0",
                backgroundColor: FILLER_COLOR,
                width: 52,
                margin: "-2px 0",
              }}
            />
            <FrameMidProgress.Right completed={completed} />
            <div
              css={{
                flex: "1 1 0",
                backgroundColor: FILLER_COLOR,
                width: 52,
                margin: "-2px 0",
              }}
            />
          </div>
        </div>

        {/*  BOTTOM */}
        <div
          css={{
            display: "flex",
            alignItems: "end",
            width: "100%",
            bottom: 0,
            height: 261,
          }}
        >
          <div
            css={{
              marginLeft: -1,
              width: 194,
              height: 261,
              display: "flex",
              alignItems: "end",
              userSelect: "none",
            }}
          >
            <Image alt="" src={bottomLeftCorner} draggable={false} />
          </div>

          <FrameBlankFiller />

          <div
            css={{
              height: 35,
              display: "flex",
              alignItems: "end",
              userSelect: "none",
            }}
          >
            <Image alt="" src={bottomMidWhole} />
          </div>

          <FrameBlankFiller />

          <div
            css={{
              marginRight: -1,
              width: 194,
              height: 261,
              display: "flex",
              alignItems: "end",
              userSelect: "none",
            }}
          >
            <Image alt="" src={bottomRightCorner} draggable={false} />
          </div>
        </div>
      </div>
    </div>
  )
}
const OuterFrame = ({ openMenu, onOpen, completed, onScroll }) => {
  return (
    <>
      <div
        css={{
          zIndex: 2,
          position: "relative",
          width: "100vw",
        }}
      >
        <HamburgerMenu
          openMenu={openMenu}
          onOpen={onOpen}
          onScroll={onScroll}
        />
        <DesktopOuterFrame
          completed={completed * 98}
          openMenu={openMenu}
          onOpen={onOpen}
          css={{
            display: "block",
            "@media screen and (max-width: 751px)": {
              display: "none",
            },
          }}
        />

        <MobileNavigationBar
          openMenu={openMenu}
          onOpen={onOpen}
          css={{
            display: "none",
            "@media screen and (max-width: 750px)": {
              display: "flex",
            },
          }}
        />
      </div>
    </>
  )
}

export default OuterFrame
