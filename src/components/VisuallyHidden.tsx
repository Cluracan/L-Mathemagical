import { Box, type BoxProps } from "@mui/material";
import visuallyHidden from "@mui/utils/visuallyHidden"
import type { PropsWithChildren } from "react";

// This allows you to pass Box props like aria, role, scx overides
type VisuallyHiddenProps = PropsWithChildren<BoxProps>;

export const VisuallyHidden = ({ children }: VisuallyHiddenProps) => {
  return (
    <Box
      sx={visuallyHidden}
    >
      {children}
    </Box>
  );
};
