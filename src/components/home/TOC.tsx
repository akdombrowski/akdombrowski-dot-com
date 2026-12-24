import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";

import VideoContainer from "@/components/videos/VideoContainer";
import { KAPTCHA_ME_VIDEOS, VIDEOS_TITLE_URL } from "@/components/videos/VideoURLs";
import _ from "lodash";
import { Typography } from "@mui/material";
import { MyBtn } from "@/components/MyBtn";
import Stack from "@mui/material/Stack";

import Link from "next/link";
import Image from "next/image";

const highlightVideo = _.find(VIDEOS_TITLE_URL, (vid) => {
  return vid.title.startsWith("OAuth 2.0: Implicit, Authorization Code, and PKCE");
})!;

const kaptchameShort = _.find(KAPTCHA_ME_VIDEOS, (vid) => {
  return vid.title.startsWith("kaptcha-me racing theme short");
})!;

export default function TOC() {
  return (
    // <Box id="toc" display="flex" width="100%">
    <Grid
      id="toc-grid"
      container
      size={12}
      sx={{ justifyContent: "center", alignItems: "stretch" }}
      // rowSpacing={{ xs: 1, sm: 2, md: 3 }}
    >
      <Grid
        id="toc-videosRow"
        container
        size={12}
        sx={{ justifyContent: "space-between", alignItems: "stretch" }}
      >
        <Grid
          id="toc-videosBtnGridWrapper"
          size={1}
          sx={{ display: "flex", justifyContent: "left", alignItems: "stretch" }}
        >
          <MyBtn href="/videos">
            <Typography
              variant="poster"
              color="text.light"
            >
              Videos
            </Typography>
          </MyBtn>
        </Grid>

        <Grid
          id="toc-videoClipsWrapper"
          size={9}
          container
          sx={{ justifyContent: "end", alignItems: "stretch", pl: 6, gap: 0 }}
        >

          <Grid
            id="toc-videoWrapper-katpchame"
            size={5}
            sx={{
              display: "flex",
              justifyContent: "end",
              alignItems: "stretch",
              minWidth: { xs: 320, sm: 400 },
            }}
          >
            <VideoContainer
              video={kaptchameShort}
              size={12}
              justifyContent="end"
            />
          </Grid>
        </Grid>
      </Grid>

      <Grid
        id="toc-dividerWrapper"
        size={12}
        sx={{ py: 2, display: "flex", justifyContent: "center", alignItems: "stretch" }}
      >
        <Divider
          variant="fullWidth"
          sx={{ borderColor: "#11004A", borderWidth: "1px", width: "100%" }}
        />
      </Grid>

      <Grid
        id="toc-blogsRow"
        container
        size={12}
        sx={{ justifyContent: "between", alignItems: "stretch" }}
      >
        <Grid
          id="toc-blogsBtnGridWrapper"
          size={{ xs: 2 }}
          sx={{
            display: "flex",
            justifyContent: "left",
            alignItems: "stretch",
            pr: { xs: 0, sm: 1, md: 2, lg: 8 },
          }}
        >
          <Stack
            sx={{ width: "100%", height: "100%", justifyContent: "center", alignItems: "stretch" }}
          >
            <Box
              sx={{ pt: "auto", minHeight: "10%" }}
            ></Box>
            <MyBtn href="/blogs">
              <Typography
                variant="poster"
                color="text.light"
              >
                Blogs
              </Typography>
            </MyBtn>
            <Box
              sx={{ display: "flex", justifyContent: "end", alignItems: "start" }}
            >
              <Typography
                variant="subtitle1"
                color="text.light"
                align="center"
              >
                coming soon...
              </Typography>
            </Box>
          </Stack>
        </Grid>

        <Grid
          id="toc-blogsComingSoon"
          size={{ xs: 10 }}
          sx={{ flexGrow: 1, display: "flex", justifyContent: "end", alignItems: "center", pl: 6 }}
        >
          <Box>
            <Typography>blogs coming soon...</Typography>
          </Box>
        </Grid>
      </Grid>

      <Grid
        id="toc-blogsDividerWrapper"
        size={{ xs: 12 }}
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Divider
          variant="fullWidth"
          sx={{ borderColor: "#11004A", borderWidth: "1px", width: "100%" }}
        />
      </Grid>
    </Grid>
    // </Box>
  );
}
