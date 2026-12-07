import type { AppProps } from "next/app";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "@components/theme";
import { ColorModeProvider } from "@components/components/ui/color-mode";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider>
        <Component {...pageProps} />
      </ColorModeProvider>
    </ChakraProvider>
  );
}
