/** @jsxImportSource @emotion/react */
import Head from "next/head"
import Image from "next/image"

import subject01 from "../public/images/subject/subject01.png"
import subject02 from "../public/images/subject/subject02.png"
import subject03 from "../public/images/subject/subject03.png"
import subject04 from "../public/images/subject/subject04.png"
import subject05 from "../public/images/subject/subject05.png"
import subject06 from "../public/images/subject/subject06.png"
import subject07 from "../public/images/subject/subject07.png"

import textAboveLineBar from "../public/images/subject/textAboveLineBar.svg"
import frameLeft from "../public/images/subject/Graphic/frameLeft.svg"
import frameRight from "../public/images/subject/Graphic/frameRight.svg"

const infoObj = {
  1: {
    noImg: subject01,
    subject: "About",
    description:
      "In 2973, the Earth was devastated by a catastrophic war, only the robots were able to survive it all. In METHA, the largest Robot City on Earth, held tournaments once a year amid the shortage of mechanical gears after the war, in order to eliminate the frail robots for reproducing new robots. The (main characters) was a shoo-in but one day he was brought down by an advanced fighting machine. Reaching the brink of death, he was sent to a mechanic for dismantling. The mechanic decided that there was a chance for revival, so he put a heart in him to bring him back to life.",
  },
  2: {
    noImg: subject02,
    subject: "Robot blueprint",
    description:
      "Living in a modern era, we are blindfolded with our excessive materialistic needs and often forget what is truly meaningful to us, e.g. relationships, love, companions, emotions… We are no longer more special than robots, living in an infinite routined loop, waiting for commands to do the same tasks day in and day out. However, we need to acknowledge that everyone must be born for a reason. Trying to follow where your heart leads you will bring you to a true spiritual intrinsic satisfaction.",
  },
  3: {
    noImg: subject03,
    subject: "Heart Gear",
    description:
      "The lost five hearts represent five different moods. They are the most innocent states of the human race",
  },
  4: {
    noImg: subject04,
    subject: "Team",
    description: `(Character Name)

    I was born and raised in METHA City. Trained to become a 38-0 fighter, I was heavily beaten by a fighting machine one day. I am now hunted by a few wicked androids while communicating with you from the future. Please join me, it is also for the destiny of humans….`,
  },
  5: {
    noImg: subject05,
    subject: "Tokenomics",
    description: null,
  },
  6: {
    noImg: subject06,
    subject: "Roadmap",
    description: null,
  },
  7: {
    noImg: subject07,
    subject: "FAQ",
    description: null,
  },
}

const SessionSubject = ({ no, alignDirection, className }) => {
  return (
    <div
      className={className}
      css={{
        display: "flex",
        flexDirection: "column",
        width: 436,
        justifyContent: "center",
        alignItems: alignDirection === "left" ? "normal" : "center",
        "@media screen and (max-width: 750px)": {
          width: 218,
        },
      }}
    >
      <div
        css={{
          width: 147,
          height: 97,
          userSelect: "none",
          "@media screen and (max-width: 750px)": {
            width: 90,
            height: 75,
          },
          "@media screen and (max-width: 370px)": {
            width: 70,
            height: 55,
          },
        }}
      >
        <Image alt="" src={infoObj[no].noImg} draggable={false} />
      </div>

      <div
        css={{
          fontFamily: "NostromoRegular",
          fontWeight: 500,
          textTransform: "uppercase",
          fontSize: 40,
          LineHeight: "68px",
          letterSpacing: "0em",
          color: "white",
          textAlign: alignDirection,
          "@media screen and (max-width: 750px)": {
            fontSize: 30,
            LineHeight: "41px",
          },
          "@media screen and (max-width: 370px)": {
            fontSize: 26,
            LineHeight: "21px",
          },
        }}
      >
        {infoObj[no].subject}
      </div>
    </div>
  )
}

const DescriptionText = ({ className, text, textAlign }) => {
  return (
    <div
      className={className}
      css={{
        width: "100%",
        fontFamily: "Mohave",
        fontWeight: 400,
        fontSize: 15,
        LineHeight: "23px",
        letterSpacing: "0em",
        color: "#DFDFDF",
        textAlign: textAlign ? textAlign : "left",
        "@media screen and (max-width: 370px)": {
          fontWeight: 300,
          fontSize: 12,
        },
      }}
    >
      {text}
    </div>
  )
}

const SubTitle = ({ className, text, color, textAlign }) => {
  return (
    <div
      className={className}
      css={{
        fontFamily: "Mohave",
        fontWeight: 600,
        fontSize: 20,
        LineHeight: "28px",
        letterSpacing: "0em",
        color: color ? color : "white",
        textAlign: textAlign ? textAlign : "left",
      }}
    >
      {text}
    </div>
  )
}

const TextUnderlineBar = ({ className }) => {
  return (
    <div
      className={className}
      css={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      <div
        css={{
          display: "flex",
          width: "100%",
          backgroundColor: "#6CEBB5",
          height: "1px",
          boxShadow: "0px 0px 4px rgba(108, 235, 181, 0.6)",
        }}
      />
      <div
        css={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div css={{ width: 26, height: 16, marginTop: -9 }}>
          <Image alt="" src={frameLeft} priority />
        </div>

        <div css={{ width: 26, height: 16, marginTop: -9 }}>
          <Image alt="" src={frameRight} priority />
        </div>
      </div>
    </div>
  )
}

const SessionBlock = ({ no, alignDirection, className }) => {
  return (
    <div
      className={className}
      css={{
        width: 558,
        "@media screen and (max-width: 750px)": {
          width: 335,
        },
        "@media screen and (max-width: 370px)": {
          width: 278,
        },
      }}
    >
      <SessionSubject no={no} alignDirection={alignDirection} />
      <div
        css={{
          marginTop: 16,
          "@media screen and (max-width: 370px)": {
            marginTop: 0,
          },
        }}
      >
        <TextUnderlineBar
          css={{
            margin: "0 0 16px 0",
            "@media screen and (max-width: 750px)": {
              marginBottom: 10,
            },
            "@media screen and (max-width: 370px)": {
              marginBottom: 6,
            },
          }}
        />
        <DescriptionText
          text={infoObj[no].description}
          alignDirection={alignDirection}
        />
      </div>
    </div>
  )
}

const Text = {
  SessionSubject: SessionSubject,
  SessionTextBlock: SessionBlock,
  Description: DescriptionText,
  SubTitle: SubTitle,
  TextUnderlineBar: TextUnderlineBar,
}
export default Text
