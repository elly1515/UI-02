/** @jsxImportSource @emotion/react */
import { animated, useSpring } from "react-spring"
import { useMeasure } from "react-use"

const MoveInAnimationContainer = ({
  children,
  delay,
  pageActivate,
  // bottom,
  duration,
  className,
  smartPhoneBottom,
  tabLabBottom,
  deskTopBottom,
}) => {
  const [ref, { width: screenWidth }] = useMeasure()

  const bottom =
    screenWidth < 780
      ? smartPhoneBottom
      : screenWidth > 781 && screenWidth < 1024
      ? tabLabBottom
      : screenWidth > 1023 && deskTopBottom

  const moveActivateStatus = pageActivate
  const blurAnimationStyle = useSpring({
    delay: delay,
    position: "absolute",
    visibility: moveActivateStatus ? "visible" : "hidden",
    opacity: moveActivateStatus ? 1.0 : 0.0,
    config: { duration: 3000 },
  })
  const bottomAnimationStyle = useSpring({
    delay: delay,
    position: "absolute",
    bottom: moveActivateStatus ? bottom : `-${bottom}`,
    visibility: moveActivateStatus ? "visible" : "hidden",
  })

  // - <780 --> smartPhoneBottom
  // - >781&&<1024 --> tabLabBottom
  // - >1023  -->deskTopBottom

  return (
    <animated.div
      ref={ref}
      style={bottomAnimationStyle}
      css={{
        width: "100%",
        pointerEvents: "none",
      }}
    >
      <animated.div
        // style={blurAnimationStyle}
        css={{
          position: "absolute",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          pointerEvents: "none",
        }}
        className={className}
      >
        {children}
      </animated.div>
    </animated.div>
  )
}

export default MoveInAnimationContainer
