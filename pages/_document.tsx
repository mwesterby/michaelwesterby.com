import NextDocument, { Html, Head, Main, NextScript } from 'next/document'
import { ColorModeScript } from '@chakra-ui/react'
import customTheme from '../styles/theme'

export default class MyDocument extends NextDocument {
	render(): React.JSX.Element {
		return (
			<Html lang="en">
				<Head />
				<body>
					<ColorModeScript
						initialColorMode={customTheme.config.initialColorMode}
					/>
					<Main />
					<NextScript />
				</body>
			</Html>
		)
	}
}
