import { NextResponse } from 'next/server';

const INSTANCES = [
    'https://vid.puffyan.us',
    'https://inv.tux.pizza',
    'https://invidious.projectsegfau.lt',
    'https://invidious.fdn.fr',
    'https://yt.artemislena.eu'
];

async function fetchWithFallback(query) {
    for (const instance of INSTANCES) {
        try {
            console.log(`Trying instance: ${instance}`);
            const res = await fetch(`${instance}/api/v1/search?q=${encodeURIComponent(query)}&type=video`, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                },
                signal: AbortSignal.timeout(4000) // 4s timeout per instance
            });

            if (res.ok) {
                return await res.json();
            }
        } catch (e) {
            console.warn(`Failed to fetch from ${instance}:`, e.message);
            // Continue to next instance
        }
    }
    throw new Error('All instances failed');
}

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
        return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 });
    }

    try {
        const data = await fetchWithFallback(query);

        const videos = data.map(v => ({
            id: v.videoId,
            title: v.title,
            artist: v.author,
            thumbnail: v.videoThumbnails?.[0]?.url || `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`,
            duration: v.lengthSeconds,
        }));

        return NextResponse.json({ videos });
    } catch (error) {
        console.error('Search error:', error);
        return NextResponse.json({ error: 'Failed to fetch results from any instance' }, { status: 500 });
    }
}
