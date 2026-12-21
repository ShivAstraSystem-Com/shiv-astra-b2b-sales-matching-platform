import { unstable_cache } from 'next/cache';

export interface GoogleReview {
    author_name: string;
    author_url: string; // Profile URL
    language: string;
    original_language: string;
    profile_photo_url: string;
    rating: number; // 1-5
    relative_time_description: string;
    text: string;
    time: number;
    translated: boolean;
}

export interface NormalizedReview {
    name: string;
    role: string; // Usually just "Customer" or inferred
    text: string;
    date: string;
    avatarColor?: string; // We might not get this, but can generate or use photo
    avatarUrl?: string; // Prefer this
}

interface PlacesResponse {
    result: {
        reviews: GoogleReview[];
    };
    status: string;
}

const GOOGLE_PLACES_API_BASE = 'https://maps.googleapis.com/maps/api/place/details/json';

export const fetchGoogleReviews = async (apiKey: string, placeId: string): Promise<NormalizedReview[]> => {
    if (!apiKey || !placeId) {
        console.warn('Google Places API Key or Place ID missing.');
        return [];
    }

    try {
        const fetchReviews = async () => {
            const url = `${GOOGLE_PLACES_API_BASE}?place_id=${placeId}&fields=reviews&key=${apiKey}`;
            const res = await fetch(url, { next: { revalidate: 3600 } }); // Cache for 1 hour

            if (!res.ok) {
                throw new Error(`Failed to fetch reviews: ${res.statusText}`);
            }

            const data: PlacesResponse = await res.json();

            if (data.status !== 'OK' || !data.result.reviews) {
                console.error('Google Places API Error:', data.status);
                return [];
            }

            return data.result.reviews;
        };

        // Wrap in unstable_cache for extra caching control if needed, 
        // but fetch's `next.revalidate` is usually sufficient. 
        // We'll stick to simple fetch with tagging for now.
        const reviews = await fetchReviews();

        // Normalize
        return reviews.map(r => ({
            name: r.author_name,
            role: "Customer", // Google doesn't provide role usually
            text: r.text,
            date: r.relative_time_description,
            avatarUrl: r.profile_photo_url
        }));

    } catch (error) {
        console.error('Error fetching Google Reviews:', error);
        return [];
    }
};
