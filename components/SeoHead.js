import Head from 'next/head'
import { useRouter } from 'next/router'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://cooking-menus.netlify.app'

export default function SeoHead({
  title = 'Cooking Recipes – Delicious Dishes & Easy Homemade Meals',
  description = 'Discover a wide collection of cooking recipes, easy homemade meals, and step-by-step guides to prepare delicious dishes for your family.',
  image = `${SITE_URL}/images/cooking-recipes.jpg`,
  twitterSite = '@cookingrecipes',
}) {
  const { asPath } = useRouter()
  const path = (asPath || '/').split('#')[0].split('?')[0] || '/'
  const canonical = `${SITE_URL}${path === '/' ? '' : path}`

  return (
    <Head>
      {/* Canonical & URL */}
      <link rel="canonical" href={canonical} />
      <meta property="og:url" content={canonical} />

      {/* SEO defaults */}
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* Open Graph / Twitter */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={twitterSite} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Head>
  )
}
