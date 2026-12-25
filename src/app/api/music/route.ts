import { NextResponse } from "next/server";

export interface TrackItem {
  title: string;
  artist: string;
  image: string;
  playedAt: string;
  url?: string;
}

interface ListenBrainzAdditionalInfo {
  origin_url?: string;
  caa_release_mbid?: string;
  caa_id?: number | string;
}

interface ListenBrainzMbidMapping {
  caa_release_mbid?: string;
  caa_id?: number | string;
  recording_mbid?: string;
}

interface ListenBrainzListen {
  listened_at?: number;
  playing_now?: boolean;
  track_metadata?: {
    track_name?: string;
    artist_name?: string;
    additional_info?: ListenBrainzAdditionalInfo;
    mbid_mapping?: ListenBrainzMbidMapping;
  };
}

interface ListenBrainzResponse {
  payload?: {
    listens?: ListenBrainzListen[];
  };
}

const FALLBACK_IMAGE = "/images/hobbies/vinyl-cover.png";

function formatRelativeTime(unixSeconds?: number): string {
  if (!unixSeconds || !Number.isFinite(unixSeconds)) return "Recently";
  const diffSec = Math.max(0, Math.floor(Date.now() / 1000) - unixSeconds);
  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function buildCoverArtUrl(
  mbidMapping?: ListenBrainzMbidMapping,
  additionalInfo?: ListenBrainzAdditionalInfo
): string {
  const releaseMbid =
    mbidMapping?.caa_release_mbid || additionalInfo?.caa_release_mbid;
  const caaId = mbidMapping?.caa_id ?? additionalInfo?.caa_id;

  if (releaseMbid && caaId !== undefined && caaId !== null && String(caaId).trim() !== "") {
    return `https://coverartarchive.org/release/${encodeURIComponent(
      releaseMbid
    )}/${encodeURIComponent(String(caaId))}-250.jpg`;
  }
  return FALLBACK_IMAGE;
}

function mapListenToTrack(
  listen: ListenBrainzListen,
  username: string,
  isNowPlaying: boolean
): TrackItem | null {
  const meta = listen.track_metadata;
  const title = meta?.track_name?.trim();
  const artist = meta?.artist_name?.trim();
  if (!title && !artist) return null;

  const additionalInfo = meta?.additional_info;
  const mbidMapping = meta?.mbid_mapping;
  const url =
    additionalInfo?.origin_url ||
    (mbidMapping?.recording_mbid
      ? `https://musicbrainz.org/recording/${encodeURIComponent(
          mbidMapping.recording_mbid
        )}`
      : `https://listenbrainz.org/user/${encodeURIComponent(username)}/`);

  return {
    title: title || "Unknown Track",
    artist: artist || "Unknown Artist",
    image: buildCoverArtUrl(mbidMapping, additionalInfo),
    playedAt: isNowPlaying ? "Now playing" : formatRelativeTime(listen.listened_at),
    url,
  };
}

export async function GET() {
  const username = (process.env.LISTENBRAINZ_USERNAME || "hichirag").trim();
  if (!username) {
    return NextResponse.json({ tracks: [], isPlaying: false });
  }

  const encodedUser = encodeURIComponent(username);
  const playingNowUrl = `https://api.listenbrainz.org/1/user/${encodedUser}/playing-now`;
  const listensUrl = `https://api.listenbrainz.org/1/user/${encodedUser}/listens?count=4`;

  try {
    const [playingNowRes, listensRes] = await Promise.all([
      fetch(playingNowUrl, {
        headers: { Accept: "application/json" },
        next: { revalidate: 30 },
      }).catch(() => null),
      fetch(listensUrl, {
        headers: { Accept: "application/json" },
        next: { revalidate: 30 },
      }).catch(() => null),
    ]);

    const playingNowData: ListenBrainzResponse | null =
      playingNowRes && playingNowRes.ok ? await playingNowRes.json().catch(() => null) : null;
    const listensData: ListenBrainzResponse | null =
      listensRes && listensRes.ok ? await listensRes.json().catch(() => null) : null;

    const nowListens = Array.isArray(playingNowData?.payload?.listens)
      ? playingNowData.payload.listens
      : [];
    const recentListens = Array.isArray(listensData?.payload?.listens)
      ? listensData.payload.listens
      : [];

    const tracks: TrackItem[] = [];
    let isPlaying = false;

    if (nowListens.length > 0) {
      const current = mapListenToTrack(nowListens[0], username, true);
      if (current) {
        tracks.push(current);
        isPlaying = true;
      }
    }

    for (const listen of recentListens) {
      if (tracks.length >= 4) break;
      const mapped = mapListenToTrack(listen, username, false);
      if (!mapped) continue;

      if (
        isPlaying &&
        tracks.length === 1 &&
        tracks[0].title.toLowerCase() === mapped.title.toLowerCase() &&
        tracks[0].artist.toLowerCase() === mapped.artist.toLowerCase()
      ) {
        continue;
      }
      tracks.push(mapped);
    }

    return NextResponse.json({
      tracks: tracks.slice(0, 4),
      isPlaying,
    });
  } catch {
    return NextResponse.json({ tracks: [], isPlaying: false });
  }
}
