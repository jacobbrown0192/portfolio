import { chakra } from "@chakra-ui/react";
import { motion } from "framer-motion";

// `transition` is also a Chakra style prop; forward it so framer-motion gets it.
export const ChakraMotionBox = chakra(motion.div, {}, {
  forwardProps: ["transition"],
});
