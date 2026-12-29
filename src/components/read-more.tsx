"use client";

import Link from "next/link";
import * as React from "react";

interface LTProps extends React.ComponentProps<"span"> {
  text: any;
  maxLength: number;
  href: string;
}

export const LongText = ({ text, maxLength, href, className, ...props }: LTProps) => {
  const [isExpanded, setIsExpanded] = React.useState<boolean>(false);

  if (text?.length <= maxLength) {
    return <span>{text}</span>;
  }

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <span className={className} {...props}>
      {isExpanded ? text : text?.slice(0, maxLength)}
      {isExpanded ? (
        <button
          className="ml-2 rounded-sm bg-secondary/90 px-2 font-semibold text-secondary-foreground hover:bg-accent"
          onClick={toggleExpanded}
        >
          Read less
        </button>
      ) : (
        <Link
          href={href}
          className="ml-2 rounded-sm bg-secondary/90 px-2 font-semibold text-secondary-foreground hover:bg-accent"
          onClick={toggleExpanded}
        >
          ...Read more
        </Link>
      )}
    </span>
  );
};
