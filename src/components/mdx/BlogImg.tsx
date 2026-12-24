import Box from "@mui/material/Box";
import Image from "next/image";
import type {SxProps} from "@mui/material"

export default function BlogImg({
  src,
  containerWidth,
  isCentered,
  containerStyles = [],
  ...props
}: {
  src: string;
  containerWidth?: number | string;
  isCentered?: boolean;
  containerStyles?: SxProps;
}) {
  return (
    <Box
      sx={[
        { width: containerWidth ?? "80%", position: "relative", mx: isCentered ? "auto" : "" },
        ...(Array.isArray(containerStyles) ? containerStyles : [containerStyles]),
      ]}
    >
      <Image
        src={src}
        alt="Graphic depicting how PKCE stops the attack"
        fill
        {...props}
      />
    </Box>
  );
}
