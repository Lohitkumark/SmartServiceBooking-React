import CircularProgress from "@mui/material/CircularProgress";
import React from "react";

export const Loader = () => {
  return (
    <>
      <CircularProgress enableTrackSlot size={40} aria-label="Loading…" />
    </>
  );
};
