import type { CSSProperties, ReactNode } from 'react';

export default function SectionHead({
  title,
  lead,
  as: Tag = 'h2',
  style,
}: {
  title: ReactNode;
  lead?: ReactNode;
  as?: 'h2' | 'h3';
  style?: CSSProperties;
}) {
  return (
    <div className="sec-head" data-anim="up" style={style}>
      <Tag>{title}</Tag>
      <span className="rule" />
      {lead ? <p>{lead}</p> : null}
    </div>
  );
}
