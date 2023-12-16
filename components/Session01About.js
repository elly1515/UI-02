/** @jsxImportSource @emotion/react */

import Text from "../components/Text"
import Background from "../components/Background"

const no = 1
const Session01About = ({ currentPageIndex, scrollRef }) => {
  const pageActivate = currentPageIndex === no
  return (
    <Background.Video no={1}>
      <div
        ref={scrollRef}
        css={{
          width: "100%",
          maxWidth: 1920,
          margin: "0 auto",
          height: "100%",
          padding: "0 280px",
          "@keyframes opacity-animation": {
            "0%": { opacity: 0 },
            "20%": { opacity: 0 },
            "50%": { opacity: 0.2 },
            "80%": { opacity: 0.7 },
            "100%": { opacity: 1 },
          },

          animation: pageActivate && "opacity-animation 1s linear",
          "@media screen and (max-width: 1920px)": {
            padding: "0 144px",
          },
          "@media screen and (max-width: 780px)": {
            width: "100vw",
            padding: 0,
            display: "flex",
            justifyContent: "center",
          },
        }}
      >
        <Text.SessionTextBlock
          no={no}
          alignDirection={"left"}
          css={{
            "@keyframes top-animation": {
              "0%": { top: "33%" },
              "20%": { top: "32%" },
              "50%": { top: "31%" },
              "100%": { top: "30%" },
            },
            animation: pageActivate && "top-animation 1.2s linear",
            position: "absolute",
            top: "30%",
          }}
        />
      </div>
    </Background.Video>
  )
}

export default Session01About
