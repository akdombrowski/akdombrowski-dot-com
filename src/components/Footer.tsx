import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { StackedSocialLinks } from "@/components/social";
import Copyright from "@/components/Copyright";

export default function Footer() {
  return (
    <Container
      id="footer"
      maxWidth={false}
    >
      <Grid
        container
        id="footer-GridContainer"
        sx={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "stretch",
          height: "3rem",
        }}
      >
        <Grid
          size={{xs: 8}}
          id="footer-GridCopyright"
          sx={{ display: "flex", justifyContent: "left", alignItems: "stretch" }}
        >
          <Copyright />
        </Grid>
        <Grid
          size={{xs: 4}}
          id="footer-GridSocial"
          sx={{ display: "flex", justifyContent: "right", alignItems: "stretch" }}
        >
          <StackedSocialLinks justify="right" color="#fff"/>
        </Grid>
      </Grid>
    </Container>
  );
}
