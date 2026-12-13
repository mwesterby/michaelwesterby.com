import type { AppProps } from 'next/app'
import { ChakraProvider, useColorMode } from '@chakra-ui/react'
import customTheme from '../styles/theme'
import { Global, css } from '@emotion/react'
import { prismLightTheme, prismDarkTheme } from '../styles/prism'

const GlobalStyle = ({ children }: { children: React.ReactNode }) => {
	const { colorMode } = useColorMode()

	return (
		<>
			<Global
				styles={css`
					${colorMode == 'light' ? prismLightTheme : prismDarkTheme};
					::selection {
						background-color: #90cdf4;
						color: #fefefe;
					}
					::-moz-selection {
						background: #ffb7b7;
						color: #fefefe;
					}
					html {
						min-width: 356px;
						scroll-behavior: smooth;
					}
					#__next {
						display: flex;
						flex-direction: column;
						min-height: 100vh;
						background: ${
							colorMode === 'light' ? 'white' : '#171717'
						};
					}
				`}
			/>
			{children}
		</>
	)
}

function MyApp({ Component, pageProps }: AppProps): React.JSX.Element {
	return (
		<ChakraProvider resetCSS theme={customTheme}>
			<GlobalStyle>
				<Component {...pageProps} />
			</GlobalStyle>
		</ChakraProvider>
	)
}
export default MyApp
