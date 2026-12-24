"use client";

import NextLink from "next/link";
import Button from "@mui/material/Button";

export function MyBtn(props: { href: string; children: React.ReactNode }) {
  return (
    <Button
      component={NextLink}
      href={props.href}
      variant="contained"
      fullWidth
      sx={{ backgroundColor: "transparent" }}
    >
      {props.children}
    </Button>
  );
}
