import { NextResponse } from "next/server";

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_ENDPOINT =
  "https://api.spotify.com/v1/me/player/recently-played?limit=1";

async function getAccessToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string
) {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    cache: "no-store",
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { access_token?: string };
  return data.access_token ?? null;
}

export async function GET() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return NextResponse.json({
      configured: false,
      isPlaying: false,
      title: "Midnight Coding Rotation",
      artist: "Connect Spotify env keys for live track",
      album: "Debdip's Playlist",
      songUrl: "https://open.spotify.com",
    });
  }

  try {
    const accessToken = await getAccessToken(
      clientId,
      clientSecret,
      refreshToken
    );

    if (!accessToken) {
      return NextResponse.json({
        configured: true,
        isPlaying: false,
        title: "Offline on Spotify",
        artist: "Check refresh token",
        album: "",
        songUrl: "https://open.spotify.com",
      });
    }

    const nowPlayingRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    if (nowPlayingRes.status === 200) {
      const song = (await nowPlayingRes.json()) as {
        is_playing?: boolean;
        item?: {
          name: string;
          artists: { name: string }[];
          album: { name: string; images: { url: string }[] };
          external_urls: { spotify: string };
        };
      };

      if (song.item) {
        return NextResponse.json({
          configured: true,
          isPlaying: Boolean(song.is_playing),
          title: song.item.name,
          artist: song.item.artists.map((a) => a.name).join(", "),
          album: song.item.album.name,
          albumArt: song.item.album.images[0]?.url,
          songUrl: song.item.external_urls.spotify,
        });
      }
    }

    const recentRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    if (recentRes.ok) {
      const recent = (await recentRes.json()) as {
        items?: {
          track: {
            name: string;
            artists: { name: string }[];
            album: { name: string; images: { url: string }[] };
            external_urls: { spotify: string };
          };
        }[];
      };
      const track = recent.items?.[0]?.track;
      if (track) {
        return NextResponse.json({
          configured: true,
          isPlaying: false,
          title: track.name,
          artist: track.artists.map((a) => a.name).join(", "),
          album: track.album.name,
          albumArt: track.album.images[0]?.url,
          songUrl: track.external_urls.spotify,
        });
      }
    }

    return NextResponse.json({
      configured: true,
      isPlaying: false,
      title: "Not Playing Right Now",
      artist: "Spotify",
      album: "",
      songUrl: "https://open.spotify.com",
    });
  } catch {
    return NextResponse.json({
      configured: true,
      isPlaying: false,
      title: "Spotify Unavailable",
      artist: "Retry shortly",
      album: "",
      songUrl: "https://open.spotify.com",
    });
  }
}
