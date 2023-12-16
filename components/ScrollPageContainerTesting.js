/** @jsxImportSource @emotion/react */
import Head from "next/head"
import Image from "next/image"
import styles from "../styles/Home.module.css"
import React, { useEffect, useRef, useState } from "react"
import { animated, config, useSprings, useSpring } from "react-spring"
import _ from "lodash"
import { useWheel, useScroll, useDrag, useGesture } from "@use-gesture/react"

export default function ScrollPageContainer({
  children,

  scrollRef,

  currentPageIndex,
  onChangeCurrentPage,
}) {
  const pages = React.Children.toArray(children).map((child, idx) => [
    idx,
    child,
  ])
  const pageCount = pages.length

  const springs = useSprings(
    pageCount,
    _.times(pageCount, (pageIndex) => ({
      position: "absolute",
      top: pageIndex < currentPageIndex ? "-100%" : "0%",
      left: 0,
    }))
  )

  // TODO:NEED TO TEST IN PHONE
  const actionDown = currentPageIndex + 1
  const actionUp = currentPageIndex - 1
  const bind = useGesture({
    onWheelEnd: (state) => {
      console.log("wheeling")
      if (state.direction[1] === 1) {
        console.log("wheel down")
        onChangeCurrentPage(currentPageIndex === 7 ? 7 : actionDown)
      } else if (state.direction[1] === -1) {
        console.log("wheel up")
        onChangeCurrentPage(currentPageIndex === 0 ? 0 : actionUp)
      }
    },
    onScrollEnd: (state) => {
      if (state.direction[1] === 1) {
        console.log("wheel down")
        onChangeCurrentPage(currentPageIndex === 7 ? 7 : actionDown)
      } else if (state.direction[1] === -1) {
        console.log("wheel up")
        onChangeCurrentPage(currentPageIndex === 0 ? 0 : actionUp)
      }
    },
    onDragEnd: (state) => {
      if (state.axis === "y") {
        if (state.direction[1] === 1) {
          console.log("wheel down")
          onChangeCurrentPage(currentPageIndex === 0 ? 0 : actionUp)
        } else if (state.direction[1] === -1) {
          console.log("wheel up")
          onChangeCurrentPage(currentPageIndex === 7 ? 7 : actionDown)
        }
      }
    },
  })

  return (
    <div css={{ width: "100%", height: "100%" }}>
      <div
        ref={scrollRef}
        css={{
          width: "100%",
          height: "100%",
          position: "relative",
          overflowX: "hidden",
          overflowY: "scroll",
          "&::-webkit-scrollbar": {
            display: "none",
          },
        }}
        {...bind()}
      >
        <div
          css={{ position: "sticky", top: 0, width: "100%", height: "100%" }}
        >
          {_.map(_.reverse(pages), ([pageIndex, elem]) => (
            <animated.div
              className={"page-" + pageIndex} //no meaning
              key={pageIndex}
              style={springs[pageIndex]}
              css={{ width: "100%", height: "100%" }}
            >
              {elem}
            </animated.div>
          ))}
        </div>
        ​
        {React.Children.map(children, (c, idx) => (
          <div key={idx} css={{ width: "100%", height: "100%" }}>
            {/* empty */}
          </div>
        ))}
      </div>
    </div>
  )
}
