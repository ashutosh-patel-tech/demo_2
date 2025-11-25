import { ReactNode } from "react";
import Head from "next/head";
import { AppBar, Toolbar, Typography, Container } from "@mui/material";
import Link from "next/link";

type Props = {
  children: ReactNode;
  title?: string;
};

export default function Layout({ children, title }: Props) {
  const pageTitle = title ? `${title} | Feedback App` : "Feedback App";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
      </Head>

      <AppBar position="static">
        <Toolbar>
          <Link href="/" style={{ textDecoration: "none", color: "white" }}>
            <Typography variant="h6">Feedback App</Typography>
          </Link>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>{children}</Container>
    </>
  );
}
