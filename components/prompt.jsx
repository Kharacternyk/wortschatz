import { Avatar, Chip, Link, Typography } from "@mui/material";
import { memo } from "react";

export const Prompt = memo(({ noun }) => {
  return (
    <Typography component="div">
      Wie heißt{" "}
      <span lang="en-us">
        <Link
          href={`https://www.merriam-webster.com/dictionary/${noun}`}
          target="_blank"
          rel="noopener"
          tabIndex={-1}
        >
          <Chip avatar={donut} label={noun} />
        </Link>
      </span>{" "}
      auf <Chip avatar={pretzel} label={"Deutsch"} />?
    </Typography>
  );
});

const donut = <Avatar>🍩</Avatar>;
const pretzel = <Avatar>🥨</Avatar>;
