import styles from './style.module.css';

export default function NavigationTab() {
  return (
    <header
      className={`${styles.header} flex h-12 w-full items-center justify-between pr-2 pl-2`}
    >
      <h1 className={`text-2xl`}>สภานักเรียน</h1>
    </header>
  );
}
