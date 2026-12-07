import { CloseButton, Drawer, Portal, Stack } from "@chakra-ui/react";
import { MobileNavItem } from "@components/components/nav/mobileNavItem";
import { IconList } from "@components/components/iconList";
import { socialsData } from "@components/components/socialsData";
import { ColorModeButton } from "@components/components/nav/colorModeButton";
import { useColorMode } from "@components/components/ui/color-mode";

interface MobileNavProps {
  isOpen: boolean;
  onMobileClose: () => void;
  setNavLock: (lock: boolean) => void;
}

export const MobileNav = ({
  isOpen,
  onMobileClose,
  setNavLock,
}: MobileNavProps) => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Drawer.Root
      open={isOpen}
      onOpenChange={(e) => {
        if (!e.open) onMobileClose();
      }}
      placement={"end"}
      size={"full"}
    >
      <Portal>
        <Drawer.Positioner>
          <Drawer.Content bg={"background"} _dark={{ bg: "backgroundDark" }}>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
            <Drawer.Body px={6} py={2} textStyle={"md"}>
              <Stack>
                <MobileNavItem
                  scrollToId={"hero"}
                  href="/#"
                  name="Home"
                  onMobileClose={onMobileClose}
                  setNavLock={setNavLock}
                />
                <MobileNavItem
                  scrollToId={"about"}
                  href="/#about"
                  name="About"
                  onMobileClose={onMobileClose}
                  setNavLock={setNavLock}
                />
                <MobileNavItem
                  scrollToId={"projects"}
                  href="/#projects"
                  name="Projects"
                  onMobileClose={onMobileClose}
                  setNavLock={setNavLock}
                />
                <MobileNavItem
                  scrollToId={"skills"}
                  href="/#skills"
                  name="Skills"
                  onMobileClose={onMobileClose}
                  setNavLock={setNavLock}
                />
                <MobileNavItem
                  scrollToId={"experience"}
                  href="/#experience"
                  name="Experience"
                  onMobileClose={onMobileClose}
                  setNavLock={setNavLock}
                />
                <IconList
                  direction={"row"}
                  py={2}
                  ml={4}
                  iconList={socialsData}
                  linkVariant={"mobileSocials"}
                />
                <ColorModeButton
                  ml={4}
                  onClick={toggleColorMode}
                  colorMode={colorMode}
                />
              </Stack>
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};
