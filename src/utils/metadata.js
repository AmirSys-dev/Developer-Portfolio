export function generateMetadata({ title, description, path, type = 'website', image }) {
    const siteUrl = 'https://amiruddin.dev'; // Update with your actual domain
    const fullUrl = `${siteUrl}${path}`;
    const ogImage = image || `${siteUrl}/og-image.jpg`; // Default OG image

    return {
        title: title,
        description: description,
        metadataBase: new URL(siteUrl),
        openGraph: {
            title: title,
            description: description,
            url: fullUrl,
            siteName: 'Amiruddin Portfolio',
            type: type,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: title
                }
            ],
            locale: 'en_US'
        },
        twitter: {
            card: 'summary_large_image',
            title: title,
            description: description,
            images: [ogImage],
            creator: '@amir1dev'
        },
        alternates: {
            canonical: fullUrl
        }
    };
}

export function generateArticleMetadata({ title, description, path, publishedTime, modifiedTime, authors = ['Amiruddin'], tags = [] }) {
    const siteUrl = 'https://amiruddin.dev';
    const fullUrl = `${siteUrl}${path}`;
    const ogImage = `${siteUrl}/og-image.jpg`;

    return {
        title: title,
        description: description,
        metadataBase: new URL(siteUrl),
        openGraph: {
            title: title,
            description: description,
            url: fullUrl,
            siteName: 'Amiruddin Portfolio',
            type: 'article',
            publishedTime: publishedTime,
            modifiedTime: modifiedTime || publishedTime,
            authors: authors,
            tags: tags,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: title
                }
            ],
            locale: 'en_US'
        },
        twitter: {
            card: 'summary_large_image',
            title: title,
            description: description,
            images: [ogImage],
            creator: '@amir1dev'
        },
        alternates: {
            canonical: fullUrl
        }
    };
}
