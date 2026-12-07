import { Flex, Heading, Separator } from "@chakra-ui/react";

export const PageHeading = ({ title }: { title: string }) => {
  return (
    <Flex justifyContent="center" py="2rem">
      <Separator
        orientation={"horizontal"}
        variant={"pageHeading"}
        width="4rem"
      />
      <Heading fontSize="5" width="fit-content" px="1rem">
        {title.toUpperCase()}
      </Heading>
      <Separator
        orientation={"horizontal"}
        variant={"pageHeading"}
        width="4rem"
      />
    </Flex>
  );
};
