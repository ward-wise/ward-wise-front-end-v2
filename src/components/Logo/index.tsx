import { useId } from "react";
import classNames from "classnames";
import styles from "./styles.module.css";

interface LogoProps extends React.SVGAttributes<SVGSVGElement> {
  /** Width and height in pixels. */
  size?: number;
}

// The Ward Wise mark, drawn inline so it follows the light and dark theme colors.
// Decorative: put the "Ward Wise" text next to it rather than relying on the image.
export default function Logo({ size = 64, className, ...props }: LogoProps) {
  // Unique per logo, so two logos on one page (e.g. header + About) don't share a gradient id.
  const beamId = useId();

  return (
    <svg
      {...props}
      className={classNames(className, styles.wrapper)}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={beamId}
          x1="18"
          y1="46"
          x2="54"
          y2="16"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" className={styles.beam} stopOpacity="0.22" />
          <stop offset="1" className={styles.beam} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <path d="M18 46 L52 2 L58 34 Z" fill={`url(#${beamId})`} />
      <path
        d="M18 46 L30 33 L39 38 L52 18"
        className={styles.line}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="18" r="4.2" className={styles.dot} />
      <circle cx="18" cy="46" r="4.6" className={styles.base} />
    </svg>
  );
}
