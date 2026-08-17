export function Status({ value }: { value: string }) {
  const key = value.toLowerCase();
  return <span className={`status status-${key}`}>{value}</span>;
}
