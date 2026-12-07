import { Button, ButtonProps, Icon } from "@chakra-ui/react";
import { Icon as Iconify } from "@iconify/react";
import { ColorMode } from "@components/components/ui/color-mode";

interface ColorModeButtonProps extends ButtonProps {
  colorMode: ColorMode;
  onClick: () => void;
}

export const ColorModeButton = ({
  colorMode,
  onClick,
  ...props
}: ColorModeButtonProps) => (
  <Button
    onClick={onClick}
    variant={"colorMode"}
    aria-label={"Toggle Color Mode"}
    {...props}
  >
    <Icon asChild>
      <Iconify icon={colorMode === "light" ? "fa6-solid:sun" : "fa6-solid:moon"} />
    </Icon>
  </Button>
);
