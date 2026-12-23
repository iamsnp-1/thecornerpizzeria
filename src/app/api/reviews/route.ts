import { NextResponse } from "next/server";

export const revalidate = 3600;

interface GooglePlaceReview {
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: {
    text?: string;
  };
}

interface GooglePlacesResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlaceReview[];
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  // Never fabricate ratings or reviews when API credentials are not configured.
  if (!apiKey || !placeId) {
    return NextResponse.json({
      configured: false,
      rating: null,
      reviewCount: null,
      googleMapsUri: null,
      reviews: [],
    });
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const response = await fetch(endpoint, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "rating,userRatingCount,googleMapsUri,reviews.authorAttribution,reviews.rating,reviews.relativePublishTimeDescription,reviews.text",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          configured: false,
          rating: null,
          reviewCount: null,
          googleMapsUri: null,
          reviews: [],
        },
        { status: 200 }
      );
    }

    const data = (await response.json()) as GooglePlacesResponse;

    const reviews = (data.reviews ?? [])
      .filter((r) => r.authorAttribution?.displayName && r.text?.text)
      .slice(0, 6)
      .map((r, idx) => ({
        id: `g-rev-${idx}`,
        author: r.authorAttribution?.displayName ?? "Google Reviewer",
        authorUri: r.authorAttribution?.uri ?? null,
        rating: r.rating ?? 0,
        relativeTime: r.relativePublishTimeDescription ?? "",
        text: r.text?.text ?? "",
      }));

    return NextResponse.json({
      configured: true,
      rating: typeof data.rating === "number" ? data.rating : null,
      reviewCount:
        typeof data.userRatingCount === "number" ? data.userRatingCount : null,
      googleMapsUri: data.googleMapsUri ?? null,
      reviews,
    });
  } catch {
    return NextResponse.json({
      configured: false,
      rating: null,
      reviewCount: null,
      googleMapsUri: null,
      reviews: [],
    });
  }
}
