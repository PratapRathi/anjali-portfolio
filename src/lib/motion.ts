type types =  {
  direction: "left" | "right" | "up" | "down" | "",
  type: "spring" | "tween" | "keyframes" | "inertia",
  delay: number,
  duration: number
}

export const textVariant = (delay: number = 0) => {
  return {
    hidden: {
      y: -50,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as types["type"],
        duration: 1.25,
        delay: delay,
      },
    },
  };
};

export const fadeIn = (direction: types["direction"], type: types["type"], delay: types["delay"], duration: types["duration"]) => {
  return {
    hidden: {
      x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
      y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type,
        delay: delay,
        duration: duration,
        ease: "easeOut" as const,
      },
    },
  };
};

export const zoomIn = (delay: string, duration: string) => {
  return {
    hidden: {
      scale: 0,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "tween",
        delay: delay,
        duration: duration,
        ease: "easeOut",
      },
    },
  };
};

export const slideIn = (direction: types["direction"], type: types["type"], delay: types["delay"], duration: types["duration"]) => {
  return {
    hidden: {
      x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
      y: direction === "up" ? "100%" : direction === "down" ? "100%" : 0,
    },
    show: {
      x: 0,
      y: 0,
      transition: {
        type: type,
        delay: delay,
        duration: duration,
        ease: "easeOut" as const,
      },
    },
  };
};

export const staggerContainer = (staggerChildren: string, delayChildren: string) => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: staggerChildren,
        delayChildren: delayChildren || 0,
      },
    },
  };
};