/** @jsxImportSource @emotion/react */
import React, { useState } from "react"
import Image from "next/image"

// import mainBtnTransparent from "../public/images/button/mainBtnTransparent.svg"
// import mainBtn from "../public/images/button/mainBtn.svg"

// function videoPlayBtn({}) {
//   return (
//     <svg
//       width="100"
//       height="100"
//       viewBox="0 0 100 100"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//     >
//       <circle
//         cx="50"
//         cy="50"
//         r="48.5909"
//         fill="white"
//         fill-opacity="0.3"
//         stroke="white"
//       />
//       <path
//         d="M43.6364 63.6364V36.3636L61.8182 49.3294L43.6364 63.6364Z"
//         fill="white"
//       />
//     </svg>
//   )
// }
function ButtonImgContainer({
  className,
  img,
  hoverImg,
  onClick,
  width,
  height,
}) {
  const [isTransparent, setTransparent] = useState(true)
  return (
    <div
      className={className}
      css={{
        cursor: "pointer",
        height: height,
        width: width,
        userSelect: "none",
        display: "flex",
        alignItems: "center",
      }}
      onMouseEnter={() => setTransparent(!isTransparent)}
      onMouseLeave={() => setTransparent(!isTransparent)}
      onClick={onClick}
    >
      <Image
        alt=""
        src={isTransparent ? img : hoverImg ? hoverImg : img}
        draggable={false}
      />
    </div>
  )
}

const HOVER_COLOR = "#6CEBB5"
const ButtonTextContainer = () => {
  const [isTransparent, setTransparent] = useState(true)

  return (
    <div
      css={{
        position: "relative",
        cursor: "pointer",
        height: 40,
        width: 180,
      }}
      onMouseEnter={() => setTransparent(!isTransparent)}
      onMouseLeave={() => setTransparent(!isTransparent)}
    >
      {/* <Image alt="" src={isTransparent ? mainBtnTransparent : mainBtn} />
      <div
        css={{
          color: isTransparent ? "white" : "black",
          width: "100%",
          position: "absolute",
          top: 0,
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "NostromoRegular",
          fontWeight: 700,
          textTransform: "uppercase",
          fontSize: 14,
          LineHeight: "19px",
          letterSpacing: "0em",
        }}
      >
        {text}
      </div> */}
    </div>
  )
}

const Button = {
  ImgContainer: ButtonImgContainer,
  TextContainer: ButtonTextContainer,
}

export default Button
