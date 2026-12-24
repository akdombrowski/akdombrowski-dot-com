import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";

import VideoContainer from "@/components/videos/VideoContainer";
import { KAPTCHA_ME_VIDEOS } from "@/components/videos/VideoURLs";
import _ from "lodash";
import Typography from "@mui/material/Typography";

const kaptchaMeDemo = _.find(KAPTCHA_ME_VIDEOS, (vid) => {
  return vid.title.startsWith("kaptcha-me demo");
})!;

export default function KaptchaMePage() {
  return (
    <Container id="kaptchaMePage" maxWidth={false} disableGutters>
      <Grid
        id="kaptchaMe-main-gridContainer"
        container
        sx={{ justifyContent: "space-between", alignItems: "center" }}
        rowSpacing={{ xs: 1, sm: 2, md: 3 }}
      >
        <Grid
          id="kaptchaMe-videosBtnGridWrapper"
          size={{ xs: "auto" }}
          sx={{ display: "flex", justifyContent: "left", alignItems: "stretch", maxHeight: "50vh" }}
        >
          <Typography variant="poster" color="text.light">
            kaptcha-me
          </Typography>
        </Grid>

        <Grid
          size={{ xs: "auto" }}
          container
          sx={{ justifyContent: "center", alignItems: "stretch" }}
        >
          <Grid size={{ xs: 2 }} />

          <Grid
            id="kaptchaMe-videoGridWrapper-gif"
            size={{ xs: "auto" }}
            sx={{ flexGrow: 5, display: "flex", justifyContent: "center" }}
          >
            <Box
              sx={{
                height: "100%",
                maxWidth: "100%",
                aspectRatio: 720 / 480,
                backgroundImage: "url(/kaptchaMeGoKart.gif)",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
              }}
            />
          </Grid>

          <Grid size={{ xs: "auto" }} sx={{ flexShrink: 2 }} />

          <Grid
            id="kaptchaMe-videoGridWrapper-demo"
            size={{ xs: 4, sm: 5 }}
            sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
          >
            <Box sx={{ width: "100%", maxHeight: "100%" }}>
              <VideoContainer video={kaptchaMeDemo} size={12} />
            </Box>
          </Grid>

          <Grid size={{ xs: "auto" }} sx={{ flexShrink: 2 }} />
        </Grid>

        <Grid
          id="kaptchaMe-dividerWrapper"
          size={{ xs: 12 }}
          sx={{ py: 6, display: "flex", justifyContent: "center", alignItems: "stretch" }}
        >
          <Divider
            variant="fullWidth"
            sx={{ borderColor: "#132FAA", borderWidth: "1px", width: "100%" }}
          />
        </Grid>
      </Grid>
    </Container>
  );
}
