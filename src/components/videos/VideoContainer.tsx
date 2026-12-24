"use client";
import "client-only";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import type { VideoURLObj } from "@/components/videos/VideoURLs";
import { alpha } from "@mui/material/styles";

export default function VideoContainer({
  video,
  size,
  idPrefix,
  justifyContent,
}: {
  video: VideoURLObj;
  size?: number;
  idPrefix?: string;
  justifyContent?: string;
}) {
  return (
    <Grid
      size={size}
      key={"video-" + video.title}
      sx={{
        flexGrow: 0,
        p: 0,
        display: "flex",
        justifyContent: justifyContent ?? "center",
        alignItems: "stretch",
        aspectRatio: 16 / 9,
      }}
    >
      <Box
        sx={{
          maxWidth: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          aspectRatio: 16 / 9,
        }}
      >
        <Box
          id={`${idPrefix}-videoIFrameBox`}
          sx={{ maxWidth: "100%", height: "100%", aspectRatio: 16 / 9 }}
        >
          <iframe
            id={
              video.title
                ? `${idPrefix}-${encodeURIComponent(video.title)}-iframe`
                : `${idPrefix}-iframe`
            }
            width="100%"
            height="100%"
            src={video.url}
            title="YouTube video player"
            loading="eager"
            allow="web-share;fullscreen;"
            allowFullScreen
            style={{ borderWidth: "1.5vmin", borderColor: alpha("#FFF", 0.1) }}
          />
        </Box>
      </Box>
    </Grid>
  );
}
