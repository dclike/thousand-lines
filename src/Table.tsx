import { Fragment } from "react";

type Props = {
  rows: {
    id: number;
    title: string;
    slug: string;
    description: string;
  }[];
  search?: string;
};

const markSearch = (value: string, search?: string) => {
  if (!search) return value;
  const index = value.indexOf(search);
  if (index < 0) return value;
  return (
    <>
      {value.slice(0, index)}
      <span className="marked">
        {value.slice(index, index + search.length)}
      </span>
      {value.slice(index + search.length)}
    </>
  );
};

export const Table = ({ rows, search }: Props) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "70px 2fr 2fr 200px" }}>
      {rows.map((row) => (
        <Fragment key={row.id}>
          <div className="cell">{row.id}</div>
          <div className="cell">{markSearch(row.title, search)}</div>
          <div className="cell">{markSearch(row.slug, search)}</div>
          <div className="cell">{markSearch(row.description, search)}</div>
        </Fragment>
      ))}
    </div>
  );
};
