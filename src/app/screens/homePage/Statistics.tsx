import React from "react";
import { Box, Container, Stack } from "@mui/material";
import Divider from "../../components/divider";

export default function Statistics() {
  return (
    <div className={"static-frame"}>
      <Container>
        <Stack className="info">
          <Stack className="static-box">
            <Box className="static-num">10+</Box>
            <Box className="static-text">Years of Excellence</Box>
          </Stack>
          <Divider height="64" width="2" bg="#E3C08D" />
          <Stack className="static-box">
            <Box className="static-num">25+</Box>
            <Box className="static-text">Signature Collections</Box>
          </Stack>
          <Divider height="64" width="2" bg="#E3C08D" />
          <Stack className="static-box">
            <Box className="static-num">50K+</Box>
            <Box className="static-text">Timepieces Crafted</Box>
          </Stack>
          <Divider height="64" width="2" bg="#E3C08D" />
          <Stack className="static-box">
            <Box className="static-num">40K+</Box>
            <Box className="static-text">MAEN Clients</Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
