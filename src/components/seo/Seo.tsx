import { Helmet } from 'react-helmet-async';
import { SITE } from '../../config/site';
import { absoluteUrl } from '../../utils/seo';
import { ENV } from '../../config/env';

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string;
  noindex?: boolean;
  schema?: object[];
  /** Preload the LCP image for this page. */
  preloadImage?: { srcSet: string; sizes: string };
}

export function Seo({ title, description, path, image = '/images/og-default.jpg', keywords, noindex, schema = [], preloadImage }: SeoProps) {
  const url = absoluteUrl(path);
  const img = image.startsWith('http') ? image : absoluteUrl(image);
  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex || ENV.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {preloadImage && <link rel="preload" as="image" imageSrcSet={preloadImage.srcSet} imageSizes={preloadImage.sizes} fetchPriority="high" />}
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
      ))}
    </Helmet>
  );
}
