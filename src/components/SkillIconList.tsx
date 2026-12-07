import { Icon as Iconify, IconifyIcon } from "@iconify/react";
import {
  Box,
  BoxProps,
  Icon,
  Image,
  Portal,
  Text,
  Tooltip,
  useRecipe,
} from "@chakra-ui/react";
import React, { useState } from "react";

type IconListProps = {
  iconList: IconSkillToolTip[];
};

export interface IconSkillToolTip {
  icon: IconifyIcon | string;
  label: string;
  color?: string;
  note?: string;
  svg?: string;
}

const SkillTooltip = ({ label, note }: { label: string; note?: string }) => {
  return (
    <>
      {label}
      {note && <Text>{note}</Text>}
    </>
  );
};

interface SkillIconProps extends BoxProps {
  iconItem: IconSkillToolTip;
  setIsToolTipOpen: (isOpen: boolean) => void;
}

const SkillIcon = ({
  iconItem,
  setIsToolTipOpen,
  onMouseEnter,
  onMouseLeave,
  onClick,
  ...rest
}: SkillIconProps) => {
  const recipe = useRecipe({ key: "skillIcon" });
  return (
    <Box
      css={recipe()}
      {...rest}
      // Compose with the handlers Tooltip.Trigger injects via asChild.
      onMouseEnter={(e) => {
        onMouseEnter?.(e);
        setIsToolTipOpen(true);
      }}
      onMouseLeave={(e) => {
        onMouseLeave?.(e);
        setIsToolTipOpen(false);
      }}
      onClick={(e) => {
        onClick?.(e);
        setIsToolTipOpen(true);
      }}
    >
      {iconItem.svg ? (
        <Image w={"32px"} h={"32px"} src={iconItem.svg} alt={iconItem.label} />
      ) : (
        <Icon
          asChild
          color={iconItem.color ?? "inherit"}
          _dark={{
            color: iconItem.color ?? "iconDark",
          }}
        >
          <Iconify icon={iconItem.icon} />
        </Icon>
      )}
    </Box>
  );
};

function ToolTipSkillIcon(props: { iconItem: IconSkillToolTip }) {
  const [isLabelOpen, setIsToolTipOpen] = useState(false);
  return (
    <Tooltip.Root
      open={isLabelOpen}
      positioning={{ placement: "top" }}
      lazyMount
      unmountOnExit
    >
      <Tooltip.Trigger asChild>
        <SkillIcon
          setIsToolTipOpen={setIsToolTipOpen}
          iconItem={props.iconItem}
        />
      </Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content>
            <Tooltip.Arrow>
              <Tooltip.ArrowTip />
            </Tooltip.Arrow>
            <SkillTooltip {...props.iconItem} />
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  );
}

export const IconListWithToolTip = ({ iconList }: IconListProps) => {
  return (
    <Box
      display={"flex"}
      columnGap={8}
      rowGap={5}
      justifyItems={"center"}
      flexWrap={"wrap"}
    >
      {iconList.map((iconItem, index) => (
        <ToolTipSkillIcon key={index} iconItem={iconItem} />
      ))}
    </Box>
  );
};
