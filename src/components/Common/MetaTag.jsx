import { Helmet } from "react-helmet-async";
import he from "he";

const MetaTags = ({
  title,
  description,
  keywords,
  canonicalUrl,
  ogType,
  ogTitle,
  ogDescription,
  ogUrl,
  ogImage,
  schema
}) => {
  return (
    <Helmet>
      {title && <title>{he.decode(title)}</title>}

      {description && (
        <meta name="description" content={he.decode(description)} />
      )}

      {keywords && (
        <meta name="keywords" content={he.decode(keywords)} />
      )}

      {canonicalUrl && (
        <link rel="canonical" href={he.decode(canonicalUrl)} />
      )}

      {ogTitle && (
        <meta property="og:title" content={he.decode(ogTitle)} />
      )}

      {ogType && (
        <meta property="og:type" content={ogType} />
      )}

      {ogDescription && (
        <meta property="og:description" content={he.decode(ogDescription)} />
      )}

      {ogUrl && (
        <meta property="og:url" content={he.decode(ogUrl)} />
      )}

      {ogImage && (
        <meta property="og:image" content={ogImage} />
      )}

      {schema && (
        <script type="application/ld+json">
          {schema}
        </script>
      )}
    </Helmet>
  );
};

export default MetaTags;