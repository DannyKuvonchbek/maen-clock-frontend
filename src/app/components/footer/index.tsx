import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import styled from "styled-components";

const Footers = styled.div`
  width: 100%;
  height: 590px;
  display: flex;
  background: #343434;
  background-size: cover;
`;

export default function Footer() {
  const authMember = null;

  return (
    <Footers>
      <Container>
        <Stack direction={"row"} sx={{ mt: "94px" }}>
          <Stack direction={"column"} style={{ width: "340px" }}>
            <Box>
              <img width={"100px"} src={"/icons/maen_1.png"} />
            </Box>
            <Box className={"foot-desc-txt"}>
              Focused on timeless design and precision craftsmanship, MAEN
              creates refined timepieces for those who appreciate true elegance.
              Every watch is carefully designed to combine modern character with
              classic watchmaking, creating a timepiece made to last.
            </Box>
            <Box className="sns-context">
              <img src={"/icons/facebook.svg"} />
              <img src={"/icons/twitter.svg"} />
              <img src={"/icons/instagram.svg"} />
              <img src={"/icons/youtube.svg"} />
            </Box>
          </Stack>
          <Stack sx={{ ml: "288px" }} direction={"row"}>
            <Stack>
              <Box>
                <Box className={"foot-category-title"}>Bo'limlar</Box>
                <Box className={"foot-category-link"}>
                  <Link to="/">Home</Link>
                  <Link to="/products">Products</Link>
                  {authMember && <Link to="/orders">Orders</Link>}
                  <Link to="/help">Help</Link>
                </Box>
              </Box>
            </Stack>
            <Stack sx={{ ml: "100px" }}>
              <Box>
                <Box className={"foot-category-title"}>Find us</Box>
                <Stack
                  direction={"column"}
                  sx={{ mt: "20px", justifyContent: "space-between" }}
                  className={"foot-category-link"}
                >
                  <Stack direction={"row"} className={"find-us"}>
                    <span>L.</span>
                    <div>CANADA TORONTO</div>
                  </Stack>
                  <Stack direction={"row"} className={"find-us"}>
                    <span>P.</span>
                    <div>+1 416 555 0123</div>
                  </Stack>
                  <Stack direction={"row"} className={"find-us"}>
                    <span>E.</span>
                    <div>maenwatchs@gmail.com</div>
                  </Stack>
                  <Stack direction={"row"} className={"find-us"}>
                    <span>H.</span>
                    <div>Visit 24 hours</div>
                  </Stack>
                </Stack>
              </Box>
            </Stack>
          </Stack>
        </Stack>
        <Stack
          style={{ border: "1px solid #C5C8C9", width: "100%", opacity: "0.2" }}
          sx={{ mt: "80px" }}
        ></Stack>
        <Stack className={"copyright-txt"}>
          © Copyright Maen Watchs Global, All rights reserved.
        </Stack>
      </Container>
    </Footers>
  );
}
