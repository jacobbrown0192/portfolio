import { Icon as Iconify, IconifyIcon } from "@iconify/react";
import { Icon, Link, LinkProps, Stack, StackProps } from "@chakra-ui/react";

export interface IconWithLinkProps {
  icon: IconifyIcon | string;
  url: string;
}

interface VerticalIconListProps extends StackProps {
  iconList: IconWithLinkProps[];
  linkVariant?: LinkProps["variant"];
}

export const IconList = ({
  iconList,
  linkVariant = "socials",
  ...rest
}: VerticalIconListProps) => {
  return (
    <Stack gap={4} {...rest}>
      {iconList.map((icon, index) => (
        <Link
          variant={linkVariant}
          href={icon.url}
          key={index}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon asChild>
            <Iconify icon={icon.icon} />
          </Icon>
        </Link>
      ))}
    </Stack>
  );
};
