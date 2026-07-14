"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { Avatar, Box, Button, Chip, Skeleton } from "@mui/material";
import Link from "next/link";
import { useAuth } from "@/features/auth";
import { NewDocumentButton } from "@/features/documents";
import styles from "./EditorWorkspace.module.css";
import { GoogleSignInButton } from "@/features/auth/components/GoogleSignInButton";

const features = [
  [
    "Focus without friction",
    "A writing space that keeps the next best thought within reach.",
    BoltRoundedIcon,
  ],
  [
    "Collaboration in context",
    "Comments, decisions, and teammates stay beside the work.",
    Groups2RoundedIcon,
  ],
  [
    "Every detail accounted for",
    "Autosave, version history, and sharing are quietly handled.",
    CheckCircleRoundedIcon,
  ],
];

export function EditorWorkspace() {
  const { isLoading, user } = useAuth();

  if (isLoading) {
    return <WorkspaceSkeleton />;
  }

  return user ? (
    <Dashboard userName={user.displayName ?? "there"} />
  ) : (
    <Landing />
  );
}

function Landing() {
  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <a className={styles.brand} href="#top">
          Docsheet
        </a>
        <div className={styles.navActions}>
          <a href="#how-it-works">How it works</a>
          <GoogleSignInButton />
        </div>
      </nav>
      <section className={styles.hero} id="top">
        <div className={styles.heroCopy}>
          <Chip
            className={styles.eyebrow}
            icon={<AutoAwesomeRoundedIcon />}
            label="Thoughtful collaboration"
          />
          <h1>Make room for your best thinking.</h1>
          <p>
            Draftly is a calm, collaborative home for ideas in motion—from the
            first spark to the final share.
          </p>
          <div className={styles.heroActions}>
            <GoogleSignInButton />
            <span>No setup. Just your Google account.</span>
          </div>
        </div>
        <EditorPreview />
      </section>
      <section
        className={styles.featureSection}
        id="how-it-works"
        aria-label="Draftly features"
      >
        {features.map(([title, description, Icon]) => {
          const FeatureIcon = Icon as typeof BoltRoundedIcon;
          return (
            <article className={styles.featureCard} key={title as string}>
              <FeatureIcon className={styles.featureIcon} />
              <h2>{title as string}</h2>
              <p>{description as string}</p>
            </article>
          );
        })}
      </section>
      <footer className={styles.footer}>
        <span>© 2026 Draftly</span>
        <span>Write together, clearly.</span>
      </footer>
    </main>
  );
}

function EditorPreview() {
  return (
    <div className={styles.previewShell} aria-label="Document editor preview">
      <div className={styles.previewTop}>
        <span className={styles.docIcon}>
          <DescriptionRoundedIcon />
        </span>
        <span>Project Aurora</span>
        <div className={styles.avatars}>
          <Avatar>A</Avatar>
          <Avatar>M</Avatar>
          <Avatar>R</Avatar>
        </div>
      </div>
      <div className={styles.previewBody}>
        <span className={styles.cursor}>Maya is writing</span>
        <p className={styles.previewLabel}>PROJECT BRIEF</p>
        <h2>A clearer path to the next chapter.</h2>
        <p>
          We’re building a more generous way to bring creative work into the
          world—with our community right beside us.
        </p>
        <div className={styles.previewLine} />
        <div className={styles.previewLineShort} />
      </div>
      <div className={styles.comment}>
        <Avatar>R</Avatar>
        <span>“This feels like us.”</span>
        <span>✦</span>
      </div>
    </div>
  );
}

function Dashboard({ userName }: { userName: string }) {
  return (
    <main className={styles.dashboard}>
      <header className={styles.dashboardHeader}>
        <Link className={styles.brand} href="/">
          Docsheet
        </Link>
        <Avatar>{userName.slice(0, 1)}</Avatar>
      </header>
      <section className={styles.dashboardContent}>
        <p className={styles.kicker}>YOUR WORKSPACE</p>
        <h1>Welcome back, {userName.split(" ")[0]}.</h1>
        <p className={styles.dashboardIntro}>
          Pick up where your ideas left off.
        </p>
        <div className={styles.dashboardActions}>
          <NewDocumentButton />
          <Button startIcon={<SearchRoundedIcon />} variant="outlined">
            Search documents
          </Button>
        </div>
        <article className={styles.emptyCard}>
          <DescriptionRoundedIcon />
          <h2>Your workspace is ready.</h2>
          <p>
            Create your first document to start writing and inviting
            collaborators.
          </p>
          <NewDocumentButton variant="text" />
        </article>
      </section>
    </main>
  );
}

function WorkspaceSkeleton() {
  return (
    <Box className={styles.loading}>
      <Skeleton height={40} width={140} />
      <Skeleton className={styles.loadingTitle} height={96} width="70%" />
      <Skeleton height={360} variant="rounded" width="100%" />
    </Box>
  );
}
