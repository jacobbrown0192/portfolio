import {
  ButtonGroup,
  Card,
  Flex,
  Heading,
  Icon,
  Image,
  Link,
  Stack,
  Text,
} from "@chakra-ui/react";
import { ProjectIconList } from "@components/components/projectIconList";
import { Icon as Iconify } from "@iconify/react";

export type ProjectCardProps = {
  image: string;
  title: string;
  description: string;
  technologies: string[];
  url?: string;
  codeUrl?: string;
};

const ProjectCard = ({
  image,
  title,
  description,
  technologies,
  url,
  codeUrl,
}: ProjectCardProps) => (
  <Card.Root width={{ base: "inherit", sm: "300px" }} variant={"project"}>
    <Image
      src={image}
      h="100px"
      objectFit={"cover"}
      borderTopRadius={"inherit"}
      alt={title}
    />
    <Card.Body>
      <Stack>
        <Heading fontSize={"4"}>{title}</Heading>
        <Text fontSize={"1"}>{description}</Text>
      </Stack>
    </Card.Body>
    <Card.Footer>
      <ProjectIconList iconList={technologies} fontSize="24px" />
      <ButtonGroup justifyContent={"flex-end"} gap={4}>
        {url && (
          <Link
            variant={"projectLink"}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            m={0}
          >
            <Icon asChild>
              <Iconify icon="tabler:external-link" />
            </Icon>
          </Link>
        )}
        {codeUrl && (
          <Link
            variant={"projectLink"}
            href={codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            m={0}
          >
            <Icon asChild>
              <Iconify icon="tabler:brand-git" />
            </Icon>
          </Link>
        )}
      </ButtonGroup>
    </Card.Footer>
  </Card.Root>
);

type ProjectListProps = {
  projectList: ProjectCardProps[];
};

export const ProjectList = ({ projectList }: ProjectListProps) => {
  return (
    <Flex flexWrap="wrap" gap="1rem" justifyContent="center">
      {projectList.map((project, index) => (
        <ProjectCard key={index} {...project} />
      ))}
    </Flex>
  );
};
