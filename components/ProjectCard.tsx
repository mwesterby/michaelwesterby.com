import React, { useState } from 'react'
import {
	Flex,
	LinkBox,
	LinkOverlay,
	Heading,
	Text,
	Stack,
	useColorMode,
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'

const ProjectCard = ({
	title,
	children,
	href,
}: {
	title: string
	children: React.ReactNode
	href: string
}): React.JSX.Element => {
	const { colorMode } = useColorMode()
	const borderColor = {
		light: 'gray.200',
		dark: 'gray.600',
	}
	const colorSecondary = {
		light: 'gray.700',
		dark: 'gray.400',
	}

	const boxShadowColor = {
		light: '0px 8px 26px rgba(0, 0, 0, 0.1)',
		dark: '0px 8px 26px rgba(0, 0, 0, 0.9)',
	}

	const [opacity, setOpacity] = useState(0)

	return (
		// LinkBox makes the whole card clickable while still allowing links
		// inside the description (nested <a> tags are invalid HTML)
		<LinkBox
			_hover={{
				boxShadow: boxShadowColor[colorMode],
				textDecoration: 'none',
			}}
			mt={4}
			onMouseOver={() => setOpacity(1)}
			onMouseLeave={() => setOpacity(0)}
		>
			<Flex
				align="center"
				border="1px solid"
				borderColor={borderColor[colorMode]}
				borderRadius={4}
				p={4}
			>
				<Stack>
					<Flex justify="space-between">
						<Heading as="h4" size="md" fontWeight="bold">
							<LinkOverlay href={href} title={title} isExternal>
								{title}
							</LinkOverlay>
						</Heading>
						<ExternalLinkIcon
							color={colorSecondary[colorMode]}
							opacity={opacity}
							fontSize="2xl"
						/>
					</Flex>
					<Text color={colorSecondary[colorMode]}>{children}</Text>
				</Stack>
			</Flex>
		</LinkBox>
	)
}

export default ProjectCard
