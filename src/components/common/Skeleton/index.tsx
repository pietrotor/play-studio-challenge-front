import styles from "./Skeleton.module.scss";
import type { ISkeleton } from "./types";

export const Skeleton = ({ className, ...props }: ISkeleton) => (
  <div {...props} className={`${styles.skeleton} ${className || ""}`} />
);
