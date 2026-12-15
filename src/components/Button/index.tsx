import { Button as BaseButton } from "@base-ui/react/button";
import classNames from "classnames";
import styles from "./styles.module.css";

// With `href` it's a link (<a>) that looks like a button; without, it's a real <button> for actions.
type ButtonProps =
  | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>);

export default function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { children, className, ...rest } = props;
    return (
      <a {...rest} className={classNames(className, styles.wrapper)}>
        {children}
      </a>
    );
  }

  const { children, className, ...rest } = props;
  return (
    <BaseButton {...rest} className={classNames(className, styles.wrapper)}>
      {children}
    </BaseButton>
  );
}
