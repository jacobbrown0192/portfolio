import {
  createSystem,
  defaultConfig,
  defineConfig,
  defineRecipe,
  defineSlotRecipe,
} from "@chakra-ui/react";

const colors = {
  primary: { value: "#0088EE" }, //6cbbfe
  secondary: { value: "#8377D1" },
  tertiary: { value: "#FFEAD2" },

  background: { value: "#FFEAD2" },
  backgroundDark: { value: "#16293D" },

  offColorBackground: { value: "#FFE2C2" },
  offColorBackgroundDark: { value: "#1F3A56" },
  offColorBackgroundDark2: { value: "#244262" },

  navBorderColor: { value: "#FFE2C2" },

  heading: { value: "#000000" },
  h2: { value: "#000000" },
  text: { value: "#000000" },
  textDark: { value: "#CBD5E0" },
  iconDark: { value: "#CBD5E0" },
  buttonShadow: { value: "#0366d64d" },
};

// Chakra v2's system font stack (v3 defaults to Inter).
const systemFont =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"';

const skillIcon = defineRecipe({
  className: "skill-icon",
  base: {
    height: "12",
    width: "12",
    borderRadius: "md",
    padding: "0.5rem",
    boxShadow: "0 4px 6px -1px #0088ee80,0 2px 4px -2px #0088ee60",
    _dark: {
      bg: "offColorBackgroundDark2",
    },
  },
});

const navHighlight = defineRecipe({
  className: "nav-highlight",
  base: {
    height: "5px",
    bg: "transparent",
    borderRadius: "full",
    _peerHover: {
      bg: "primary",
      transition: "all 1.5s ease",
    },
  },
});

const separator = defineRecipe({
  variants: {
    variant: {
      pageHeading: {
        "--separator-thickness": "4px",
        borderWidth: "4px",
        borderStyle: "solid",
        borderColor: "secondary",
        alignSelf: "center",
        borderRadius: "lg",
        opacity: 0.6,
      },
      socialsLine: {
        "--separator-thickness": "4px",
        borderWidth: "4px",
        borderStyle: "solid",
        borderColor: "text",
        width: "fit-content",
        mx: "auto",
        opacity: 0.6,
        _dark: {
          borderColor: "textDark",
        },
      },
    },
  },
});

const icon = defineRecipe({
  base: {
    boxSize: "8",
  },
});

const card = defineSlotRecipe({
  slots: ["root", "header", "body", "footer", "title", "description"],
  variants: {
    variant: {
      project: {
        root: {
          "--card-padding": "spacing.5",
          maxW: "300px",
          minH: "400px",
          color: "text",
          bg: "offColorBackground",
          _dark: {
            color: "textDark",
            bg: "offColorBackgroundDark",
          },
        },
        footer: {
          display: "grid",
          gridTemplateColumns: "1fr",
          rowGap: "4",
          pt: "0",
        },
      },
    },
  },
});

const linkHover = {
  textDecoration: "underline",
  textUnderlineOffset: "auto",
  textDecorationColor: "currentColor",
};

const link = defineRecipe({
  base: {
    // v2 links were plain inline anchors so they wrap inside paragraphs.
    display: "inline",
    color: "text",
    transitionProperty: "common",
    transitionDuration: "fast",
    transitionTimingFunction: "ease-out",
    _hover: linkHover,
    _dark: {
      color: "textDark",
    },
  },
  variants: {
    variant: {
      plain: {
        color: "text",
        _hover: linkHover,
        _dark: {
          color: "textDark",
        },
      },
      socials: {
        display: "block",
        width: "fit-content",
        _hover: {
          color: "primary",
          _dark: {
            color: "primary",
          },
        },
      },
      mobileSocials: {
        h: "8",
        _hover: {
          color: "primary",
          _dark: {
            color: "primary",
          },
        },
      },
      projectLink: {
        display: "block",
        width: "fit-content",
        color: "black",
        _hover: {
          color: "primary",
          _dark: {
            color: "primary",
          },
        },
        _dark: {
          color: "secondary",
        },
      },
      bodyLink: {
        color: "primary",
        textDecoration: "underline",
        _dark: {
          color: "primary",
        },
        _hover: {
          color: "secondary",
          _dark: {
            color: "secondary",
          },
        },
      },
      navItem: {
        color: "black",
        py: "6",
        px: "6",
        fontWeight: "semibold",
        alignSelf: "center",
        _hover: {
          textDecoration: "none",
        },
      },
      mobileNavItem: {
        color: "black",
        px: "6",
        pt: "4",
        pb: "3",
        fontWeight: "semibold",
        _dark: {
          color: "white",
        },
        _hover: {
          textDecoration: "none",
          color: "black",
          _dark: {
            color: "white",
          },
        },
      },
    },
  },
});

const accordion = defineSlotRecipe({
  slots: [
    "root",
    "item",
    "itemTrigger",
    "itemContent",
    "itemIndicator",
    "itemBody",
  ],
  variants: {
    variant: {
      experience: {
        root: {
          "--accordion-radius": "0",
          display: "flex",
          flexDirection: "column",
          gap: "4",
        },
        item: {
          border: "0",
        },
        itemTrigger: {
          px: "4",
          gap: "0",
          fontWeight: "normal",
          cursor: "pointer",
          bg: "primary",
          _hover: {
            bg: "primary",
          },
          _dark: {
            color: "iconDark",
          },
        },
        itemIndicator: {
          color: "inherit",
        },
        itemContent: {
          my: "4",
          bg: "offColorBackground",
          _dark: {
            bg: "offColorBackgroundDark",
          },
        },
        itemBody: {
          pt: "2",
          px: "4",
          pb: "5",
        },
      },
    },
  },
});

const buttonVariantBase = {
  // v3's button sizes child svgs (`_icon`) at the same specificity as the
  // icon recipe, so pin v2's 32px icon size here.
  _icon: {
    boxSize: "8",
  },
  bg: "offColorBackground",
  color: "inherit",
  borderWidth: "0",
  width: "fit-content",
  minW: "10",
  borderRadius: "md",
  _hover: {
    boxShadow: "{colors.buttonShadow} 0px 0px 0px 3px",
  },
  _dark: {
    bg: "offColorBackgroundDark",
    color: "textDark",
  },
};

const button = defineRecipe({
  variants: {
    variant: {
      hamburger: {
        ...buttonVariantBase,
        p: "2",
      },
      colorMode: {
        ...buttonVariantBase,
        padding: "2",
        h: "auto",
      },
    },
  },
});

const heading = defineRecipe({
  base: {
    // v2 headings were bold with a tighter line height.
    fontWeight: "bold",
  },
  variants: {
    size: {
      // v3's default size applies textStyle "xl" (fixed 1.75rem line height),
      // which overlaps when fontSize is overridden. Use v2's relative 1.2.
      xl: { textStyle: "unset", lineHeight: "1.2" },
    },
  },
});

const tooltip = defineSlotRecipe({
  slots: ["trigger", "arrow", "arrowTip", "positioner", "content"],
  base: {
    content: {
      // v2 tooltip palette: gray.700 / gray.300
      "--tooltip-bg": "#2D3748",
      color: "textDark",
      borderRadius: "md",
      fontSize: "sm",
      textStyle: "sm",
      px: "8px",
      py: "8px",
      _dark: {
        "--tooltip-bg": "#CBD5E0",
        color: "text",
      },
    },
  },
});

const config = defineConfig({
  globalCss: {
    // `_dark` resolves to ".dark &", and next-themes puts `.dark` on <html>,
    // so these must target body rather than html itself.
    body: {
      color: "text",
      bg: "background",
      _dark: {
        color: "textDark",
        bg: "backgroundDark",
      },
    },
    "html, body": {
      maxWidth: "100vw",
      overflowX: "hidden",
    },
  },
  theme: {
    // Chakra v2 breakpoints, so the responsive layout is unchanged.
    breakpoints: {
      sm: "30em",
      md: "48em",
      lg: "62em",
      xl: "80em",
      "2xl": "96em",
    },
    tokens: {
      colors,
      fonts: {
        heading: { value: systemFont },
        body: { value: systemFont },
      },
      radii: {
        image: { value: "3rem" },
      },
      fontSizes: {
        "0": { value: "12px" },
        "1": { value: "14px" },
        "2": { value: "16px" },
        "3": { value: "20px" },
        "4": { value: "24px" },
        "5": { value: "32px" },
        "6": { value: "48px" },
        "7": { value: "64px" },
      },
    },
    recipes: {
      skillIcon,
      navHighlight,
      separator,
      icon,
      link,
      button,
      heading,
    },
    slotRecipes: {
      card,
      accordion,
      tooltip,
    },
  },
});

export const system = createSystem(defaultConfig, config);
