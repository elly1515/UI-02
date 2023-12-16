/** @jsxImportSource @emotion/react */
import Image from "next/image"
import { useState } from "react"

import { useVideo } from "react-use"

import Background from "./Background"
import Button from "./Button"

import cloud from "../public/images/mintingPage/cloud.png"
import methaIsland from "../public/images/mintingPage/methaIsland.png"

const no = 0
const Session00Minting = ({ sessionRef }) => {
  return (
    <Background.Img no={no}>
      <div
        ref={sessionRef}
        css={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          css={{
            position: "absolute",
            top: 0,
            left: 0,
            "@keyframes yAaxisAnimation": {
              from: { transform: "translateY(20px)" },
              to: { transform: "translateY(-15px)" },
            },
            animation: "yAaxisAnimation 10s ease-in-out 0s infinite alternate",
            "@media screen and (max-width: 750px)": {
              "@keyframes yAaxisAnimation2": {
                from: { transform: "translateY(40px)" },
                to: { transform: "translateY(20px)" },
              },
              animation:
                "yAaxisAnimation2 10s ease-in-out 0s infinite alternate",
            },
          }}
        >
          <Image alt="" src={methaIsland} />
        </div>

        <div
          css={{
            position: "absolute",
            top: 0,
            left: 0,
            "@keyframes x-axis-animation": {
              from: { transform: "translateX(50px)" },
              to: { transform: "translateX(-200px)" },
            },
            animation: "x-axis-animation 30s ease-in-out 0s infinite alternate",
            "@media screen and (max-width: 750px)": {
              "@keyframes x-axis-animation1": {
                from: { transform: "translateX(0px)" },
                to: { transform: "translateX(-200px)" },
              },
              animation:
                "x-axis-animation1 30s ease-in-out 0s infinite alternate",
            },
          }}
        >
          <Image alt="" src={cloud} />
        </div>
      </div>
    </Background.Img>
  )
}

export default Session00Minting
