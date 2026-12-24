"use client";
import { useState } from "react";
import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Toolbar from "@mui/material/Toolbar";

const nav = [{ label: "Product approach", href: "/#work" }, { label: "kaptcha-me", href: "/projects/kaptcha-me" }, { label: "Videos", href: "/videos" }];

export default function AppAppBar() {
  const [open, setOpen] = useState(false);
  return <AppBar position="fixed" elevation={0} sx={{ bgcolor: "rgba(16,22,31,.94)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
    <Toolbar variant="dense" sx={{ minHeight: "55px!important", px: { xs: 2, md: "6vw" }, gap: 3 }}>
      <Box component={Link} href="/" sx={{ color: "white", textDecoration: "none", display: "flex", alignItems: "center", gap: 1.2, mr: "auto", fontWeight: 900, letterSpacing: "-.02em" }}>
        <Box sx={{ width: 10, height: 10, bgcolor: "#8accc6", borderRadius: "50%" }} /> Anthony Dombrowski
      </Box>
      <Box component="nav" sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
        {nav.map(item => <Button key={item.href} component={Link} href={item.href} sx={{ color: "#ddd", textTransform: "none", fontWeight: 700 }}>{item.label}</Button>)}
        <IconButton component="a" href="https://github.com/akdombrowski" aria-label="GitHub" sx={{ color: "#ddd" }}><GitHubIcon fontSize="small" /></IconButton>
        <IconButton component="a" href="https://www.linkedin.com/in/akdombrowski" aria-label="LinkedIn" sx={{ color: "#ddd" }}><LinkedInIcon fontSize="small" /></IconButton>
      </Box>
      <IconButton onClick={() => setOpen(true)} aria-label="Open navigation" sx={{ display: { md: "none" }, color: "white" }}><MenuIcon /></IconButton>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { bgcolor: "#19232f", color: "white", width: "min(82vw,320px)", p: 2 } } }}>
        <IconButton onClick={() => setOpen(false)} aria-label="Close navigation" sx={{ color: "white", alignSelf: "flex-end" }}><CloseIcon /></IconButton>
        {nav.map(item => <Button key={item.href} component={Link} href={item.href} onClick={() => setOpen(false)} sx={{ color: "white", justifyContent: "flex-start", fontSize: "1.3rem", py: 2, textTransform: "none" }}>{item.label}</Button>)}
      </Drawer>
    </Toolbar>
  </AppBar>;
}
