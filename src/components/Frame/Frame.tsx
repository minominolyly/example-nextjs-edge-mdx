"use client";

import Link from "next/link";
import RoutePath from "@/constants/RoutePath";
import { useLayoutEffect, useState, type PropsWithChildren } from "react";
import { FaBlog, FaMoon, FaNewspaper, FaSun } from "react-icons/fa6";
import { Minolith } from "react-minolith";
import {
  Div,
  Footer,
  Hamburger,
  Header,
  Main,
  Nav,
  NavAccordion,
  NavBrand,
  NavBrandCenter,
  NavBrandLeft,
  NavBrandRight,
  NavMenu,
  Span,
} from "react-minolith/components";
import type ColorScheme from "react-minolith/types/ColorScheme";
import NavMenuLinkItem from "../NavMenuLinkItem";
import localStorageUtility from "@/utilities/localStorageUtility";
import LocalStorageKey from "@/constants/LocalStorageKey";
import AppConfig from "@/configurations/app.config";

export default function Frame(props: PropsWithChildren) {
  const [colorScheme, setColorScheme] = useState<ColorScheme | undefined>();

  useLayoutEffect(() => {
    const saved = localStorageUtility.getData<ColorScheme | undefined>(
      LocalStorageKey.COLOR_SCHEME,
    );
    const restoredColorScheme =
      saved ??
      (window.matchMedia?.("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setColorScheme(restoredColorScheme);
  }, []);
  const [isActive, setIsActive] = useState(false);

  return (
    <Minolith
      colorScheme={colorScheme}
      css={{
        "--minolith-font-family-main": "var(--font-family--noto-sans-jp)",
        "--minolith-font-family-heading":
          "var(--font-family--zen-antique-soft)",
      }}
    >
      <Header isSticky={true}>
        <Nav role="navigation" aria-label="main navigation">
          <NavAccordion>
            <NavBrand>
              <NavBrandLeft>
                <Hamburger
                  isActive={isActive}
                  aria-label="menu"
                  aria-expanded={isActive}
                  data-target="navbar-menu"
                  onClick={() => {
                    setIsActive(!isActive);
                  }}
                />
              </NavBrandLeft>
              <NavBrandCenter
                style={{
                  maxWidth: "none",
                }}
              >
                <Link
                  href={RoutePath.INDEX}
                  aria-label="トップページ"
                  style={{
                    color: "inherit",
                    fontWeight: 700,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  {"DEMO"}
                </Link>
              </NavBrandCenter>
              <NavBrandRight>
                <Div spacing={{ padding: { right: 0.5 } }}>
                  <Div
                    css={{
                      display: "inline-flex",
                      alignItems: "center",
                      cursor: "pointer",
                      verticalAlign: "middle",
                      paddingRight: "3rem",
                    }}
                  >
                    <Div
                      back={{
                        color: {
                          default:
                            colorScheme === "dark"
                              ? { name: "blue", lightness: 20 }
                              : { name: "orange", lightness: 60 },
                        },
                      }}
                      border={{
                        style: "solid",
                        radius: "circle",
                        color: {
                          default:
                            colorScheme === "dark"
                              ? { name: "blue", lightness: 20 }
                              : { name: "orange", lightness: 60 },
                        },
                      }}
                      css={{
                        display: "inline-flex",
                        width: "2rem",
                        height: "2rem",
                        position: "absolute",
                        alignItems: "center",
                        justifyContent: "center",
                        verticalAlign: "middle",
                        flexShrink: 0,
                        zIndex: 0,
                        marginLeft: colorScheme === "dark" ? "1rem" : "auto",
                      }}
                      onClick={() => {
                        const nextColorScheme =
                          colorScheme === "dark" ? "light" : "dark";
                        localStorageUtility.setData(
                          LocalStorageKey.COLOR_SCHEME,
                          nextColorScheme,
                        );
                        setColorScheme(nextColorScheme);
                      }}
                    >
                      {colorScheme === "dark" ? (
                        <FaMoon color="var(--minolith-color-yellow-90)" />
                      ) : (
                        <FaSun color="var(--minolith-color-yellow-90)" />
                      )}
                    </Div>
                    <Div
                      back={{
                        color: { default: { name: "gray", lightness: 50 } },
                      }}
                      border={{
                        style: "solid",
                        radius: "pill",
                        color: { default: { name: "gray", lightness: 50 } },
                      }}
                      css={{
                        display: "inline-flex",
                        width: "3rem",
                        height: "1rem",
                        position: "absolute",
                        alignItems: "center",
                        justifyContent: "center",
                        verticalAlign: "middle",
                        flexShrink: 0,
                        zIndex: -1,
                      }}
                    ></Div>
                  </Div>
                </Div>
              </NavBrandRight>
            </NavBrand>
            <NavMenu isActive={isActive}>
              <NavMenuLinkItem href={RoutePath.NEWS}>
                <Span>
                  <Span>
                    <FaNewspaper />
                  </Span>
                  <Span>{"NEWS"}</Span>
                </Span>
              </NavMenuLinkItem>
              <NavMenuLinkItem href={RoutePath.BLOGS}>
                <Span>
                  <Span>
                    <FaBlog />
                  </Span>
                  <Span>{"BLOG"}</Span>
                </Span>
              </NavMenuLinkItem>
            </NavMenu>
          </NavAccordion>
        </Nav>
      </Header>
      <Main
        css={{
          minHeight: "calc(100dvh - 8rem)",
        }}
      >
        {props.children}
      </Main>
      <Footer
        border={{
          top: {
            style: "solid",
            width: "thin",
            color: {
              colorScheme: {
                light: { default: { name: "gray", lightness: 80 } },
                dark: { default: { name: "gray", lightness: 20 } },
              },
            },
          },
        }}
        css={{
          textAlign: "center",
        }}
        spacing={{ padding: { y: 1 } }}
      >
        <Span
          fore={{
            color: {
              colorScheme: {
                light: { default: { name: "gray", lightness: 40 } },
                dark: { default: { name: "gray", lightness: 60 } },
              },
            },
            fontSize: "small",
          }}
        >
          © 2026 {`${AppConfig.AUTHOR}`}
        </Span>
      </Footer>
    </Minolith>
  );
}
