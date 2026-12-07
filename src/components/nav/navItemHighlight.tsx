import { Box, BoxProps, useRecipe } from "@chakra-ui/react";

export const NavItemHighlight = (props: BoxProps) => {
  const recipe = useRecipe({ key: "navHighlight" });

  return <Box width="auto" css={recipe()} {...props} />;
};
