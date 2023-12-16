/** @jsxImportSource @emotion/react */
import Text from "../components/Text"
import Background from "./Background"

const no = 4
const Session04Team = ({ currentPageIndex }) => {
  const pageActivate = currentPageIndex === no
  return (
    <Background.Img currentPageIndex={currentPageIndex} no={no}>
      <div
        css={{
          width: "100%",
          maxWidth: 1920,
          margin: "0 auto",
          height: "100%",
          padding: "0 280px",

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
            animation: pageActivate && "top-animation 1.2s linear",
            position: "absolute",
            top: "30%",
            "@media screen and (max-width: 780px)": {
              margin: "0 auto",
            },
          }}
        />
      </div>
    </Background.Img>
  )
}

export default Session04Team
