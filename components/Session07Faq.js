/** @jsxImportSource @emotion/react */
import Head from "next/head"
import Image from "next/image"

import { useState } from "react"

import Text from "../components/Text"
import Background from "../components/Background"

import faqOpen from "../public/images/faq/button/faqOpen.svg"
import faqOpenHover from "../public/images/faq/button/faqOpenHover.svg"
import faqClose from "../public/images/faq/button/faqClose.svg"
import faqCloseHover from "../public/images/faq/button/faqCloseHover.svg"

const faqInfo = [
  "xxxx Fundraising A total supply of 1 Billion of $METHA token would be released in Q3. Money raised would be allocated for movie and game production.",
  "",
  "xxxx Fundraising A total supply of 1 Billion of $METHA token would be released in Q3. Money raised would be allocated for movie and game production.",
  "",
  "",
  "xxxx Fundraising A total supply of 1 Billion of $METHA token would be released in Q3. Money raised would be allocated for movie and game production.",
]

const no = 7

function QuestionBlock({ index, description }) {
  const [isBtnTransparent, setIsBtnTransparent] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  return (
    <>
      <div
        css={{
          color: "#ffffff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: isVisible ? 10 : 0,
          "@media screen and (max-width: 480px)": {
            marginBottom: isVisible ? 8 : 0,
          },
        }}
      >
        <div
          css={{
            fontFamily: "Mohave",
            fontWeight: 600,
            fontSize: 20,
            LineHeight: "28px",
            letterSpacing: "0em",
          }}
        >
          Question {index}
        </div>
        <div
          onClick={() => setIsVisible(!isVisible)}
          css={{
            cursor: "pointer",
            userSelect: "none",
          }}
          onMouseEnter={() => setIsBtnTransparent(false)}
          onMouseLeave={() => setIsBtnTransparent(true)}
          onPointerDown={() => setIsBtnTransparent(false)}
          onPointerLeave={() => setIsBtnTransparent(true)}
        >
          {isVisible ? (
            <Image
              src={isBtnTransparent ? faqClose : faqCloseHover}
              alt=""
              width={32}
              height={32}
              draggable={false}
            />
          ) : (
            <Image
              src={isBtnTransparent ? faqOpen : faqOpenHover}
              alt=""
              width={32}
              height={32}
              draggable={false}
            />
          )}
        </div>
      </div>
      <div
        css={{
          overflow: "hidden",
        }}
      >
        <div
          css={{
            marginTop: "-90%",
            [isVisible && "&"]: {
              marginTop: 0,
            },
            transition: "margin-top 1s ease",
          }}
        >
          <Text.Description text={description} />
        </div>
      </div>

      <div
        css={{
          width: "100%",
          borderBottom: "1px #6CEBB5 solid",
          boxShadow: "0px 0px 4px rgba(108, 235, 181, 0.6)",
          margin: "18px 0",
          "@media screen and (max-width: 780px)": {
            margin: "10px 0",
          },
        }}
      />
    </>
  )
}

function Session07Faq({ currentPageIndex }) {
  const moveActivateStatus = currentPageIndex === no
  return (
    <Background.Video no={no} css={{ position: "absolute" }}>
      <div
        css={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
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
            animation: moveActivateStatus && "top-title-animation 1.2s linear",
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
        </div>
      </div>

      <div
        css={{
          backgroundColor: "pink",
          width: "100%",
          animation: moveActivateStatus && "opacity-delay-animation 1s linear",
        }}
      >
        <div
          css={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            top: "30%",
            "@keyframes top-content-animation": {
              "0%": { top: "34%" },
              "20%": { top: "32%" },
              "50%": { top: "31%" },
              "100%": { top: "30%" },
            },
            animation:
              moveActivateStatus && "top-content-animation 1.2s linear",
            position: "absolute",
          }}
        >
          <div
            css={{
              margin: "0 auto",
              maxWidth: 800,
              "@media screen and (max-width: 1440px)": {
                padding: "0 144px",
              },
              "@media screen and (max-width: 780px)": {
                padding: "0 110px",
              },
              "@media screen and (max-width: 750px)": {
                padding: "0 20px",
              },
            }}
          >
            {faqInfo.map((q, i) => (
              <QuestionBlock index={i + 1} description={q} key={i} />
            ))}
          </div>
        </div>
      </div>
    </Background.Video>
  )
}

export default Session07Faq
