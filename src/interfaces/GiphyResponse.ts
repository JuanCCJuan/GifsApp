export interface GiphyResponse {
    meta: Meta;
    data: GiphyGif[];
    pagination: Pagination;
}

export interface GiphyGif {
    id: string;
    url: string;
    user?: User;
    type: string;
    slug: string;
    title: string;
    source: string;
    rating: string;
    images: Images;
    username: string;
    alt_text: string;
    bitly_url: string;
    embed_url: string;
    is_sticker: number;
    source_tld: string;
    content_url: string;
    analytics: Analytics;
    bitly_gif_url: string;
    import_datetime: Date;
    source_post_url: string;
    is_low_contrast: boolean;
    trending_datetime: string;
    analytics_response_payload: string;
}

export interface Analytics {
    onload: Onclick;
    onsent: Onclick;
    onclick: Onclick;
}

export interface Onclick {
    url: string;
}

export interface Images {
    original: FixedHeight;
    fixed_width: FixedHeight;
    fixed_height: FixedHeight;
    fixed_width_small: FixedHeight;
    fixed_height_small: FixedHeight;
    fixed_width_downsampled: FixedHeight;
    fixed_height_downsampled: FixedHeight;
}

export interface FixedHeight {
    url: string;
    size: string;
    mp4?: string;
    webp: string;
    width: string;
    hash?: string;
    height: string;
    frames?: string;
    mp4_size?: string;
    webp_size: string;
}

export interface User {
    username: string;
    avatar_url: string;
    banner_url: string;
    profile_url: string;
    description: string;
    website_url: string;
    is_verified: boolean;
    banner_image: string;
    display_name: string;
    instagram_url: string;
}

export interface Meta {
    msg: string;
    status: number;
    response_id: string;
}

export interface Pagination {
    count: number;
    offset: number;
    total_count: number;
}
