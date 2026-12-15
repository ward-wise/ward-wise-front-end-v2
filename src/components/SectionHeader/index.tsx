import classNames from "classnames";
import styles from "./styles.module.css";

interface SectionHeaderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Small all-caps label above the heading, e.g. "Our goal". */
  tag: string;
  title: React.ReactNode;
  /** Larger, muted lead-in text under the heading. */
  intro?: React.ReactNode;
}

// Label + heading (+ intro). Anything passed as children (body text, buttons, links) stacks underneath.
export default function SectionHeader({
  tag,
  title,
  intro,
  children,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div {...props} className={classNames(className, styles.wrapper)}>
      <p className={styles.tag}>{tag}</p>
      <h2>{title}</h2>
      {intro && <p className={styles.intro}>{intro}</p>}
      {children}
    </div>
  );
}
