"use client";
import "client-only";

import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

import fetcher from "@/actions/fetcher";
import useSWR from "swr";
import { useState } from "react";

export default function AuthorizeBtn() {
  const { data } = useSWR(`/api/stats`, fetcher);
  const [authURL, setAuthURL] = useState<string | null>(null);
  const captureAuthURL = (url: string) => {
    setAuthURL(url);
  };
  const signIn = () => {
    if (data?.authURL) {
      captureAuthURL(data.authURL);
    }
  };

  return (
    <Grid
      container
      size={12}
    >
      <Grid size={12}>
        <Button
          variant="contained"
          sx={{ p: 2 }}
          onClick={() => signIn()}
        >
          <Typography
            sx={{ textTransform: "capitalize", my: "auto" }}
            variant="h2"
          >
            Authorize
          </Typography>
        </Button>
      </Grid>
      <Grid size={12}>
        <Typography
          sx={{}}
          variant="appBarText"
        >
          {authURL}
        </Typography>
      </Grid>
    </Grid>
  );
}
