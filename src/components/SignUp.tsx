"use client";
import "client-only";

import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

export default function SignUp() {
  return (
    <Grid
      id="signup"
      container
      spacing={3}
      sx={{ justifyContent: "center", alignItems: "stretch" }}
    >
      <Grid
        size={{ xs: 12 }}
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Typography
          variant="subtitle1"
          sx={{ textAlign: "center" }}
          color="text.secondary"
        >
          Elevate your experience with top-tier features and services.
        </Typography>
      </Grid>
      <Grid
        size={{ xs: 9 }}
        sx={{ padding: 0, display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <TextField
          id="outlined-basic"
          hiddenLabel
          fullWidth
          size="small"
          variant="outlined"
          aria-label="Enter your email address"
          placeholder="Your email address"
          slotProps={{
            htmlInput: { "autoComplete": "off", "aria-label": "Enter your email address" },
          }}
        />
      </Grid>
      <Grid
        size={{ xs: 3 }}
        sx={{ padding: 0, display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Button variant="contained" color="primary">
          Start now
        </Button>
      </Grid>
      <Grid
        size={{ xs: 12, lg: 7, xl: 6 }}
        sx={{
          padding: 0,
          paddingTop: 1,
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Typography variant="caption" sx={{ textAlign: "start", opacity: 0.8 }}>
          By clicking &quot;Start now&quot; you agree to be contacted.
        </Typography>
      </Grid>
      <Grid
        size={{ xs: 12 }}
        sx={{
          padding: 0,
          paddingTop: ".2rem",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Typography variant="caption" sx={{ textAlign: "start", opacity: 0.8 }}>
          Sometimes out of the blue... For no reason...
        </Typography>
      </Grid>
      <Grid
        size={{ xs: 5, lg: 4, xl: 3 }}
        sx={{
          paddingTop: ".15rem",
          paddingBottom: 1,
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Typography variant="caption" sx={{ textAlign: "start", opacity: 0.8 }}>
          Just kidding.
        </Typography>
      </Grid>
      <Grid
        size={{ xs: 1, xl: 3 }}
        sx={{
          paddingTop: ".15rem",
          paddingBottom: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="caption" sx={{ textAlign: "center", opacity: 0.8 }}>
          Maybe...
        </Typography>
      </Grid>
      <Grid
        size={{ xs: 6 }}
        sx={{
          paddingTop: ".15rem",
          paddingBottom: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography variant="caption" sx={{ textAlign: "center", opacity: 0.8 }}>
          I don&apos;t know. We&apos;ll see.
        </Typography>
      </Grid>
    </Grid>
  );
}
