import { MDXRemote, type MDXRemoteSerializeResult } from 'next-mdx-remote'
import { getFiles, getFileBySlug } from '../../lib/mdx'
import { GetStaticPaths, GetStaticProps } from 'next'
import BlogLayout from '../../layouts/blog'
import MDXComponents from '../../components/MDXComponents'

import IBlogPostPage from '../../interfaces/IBlogPostPage'

export default function Blog({
	mdxSource,
	frontMatter,
}: {
	mdxSource: MDXRemoteSerializeResult
	frontMatter: IBlogPostPage
}): React.JSX.Element {
	return (
		<BlogLayout frontMatter={frontMatter}>
			<MDXRemote {...mdxSource} components={MDXComponents} />
		</BlogLayout>
	)
}

export const getStaticPaths: GetStaticPaths = async () => {
	const posts = await getFiles('blog')

	return {
		paths: posts.map((p) => ({
			params: {
				slug: p.replace(/\.mdx/, ''),
			},
		})),
		fallback: false,
	}
}

export const getStaticProps: GetStaticProps = async ({ params }) => {
	const post = await getFileBySlug('blog', params.slug as string)

	return { props: post }
}
