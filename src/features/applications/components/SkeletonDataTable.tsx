import React from 'react';

export interface SkeletonHeader {
  title: string;
}

export interface SkeletonDataTableProps {
  headers: SkeletonHeader[];
  rowCount?: number;
  className?: string;
}

export const SkeletonDataTable: React.FC<SkeletonDataTableProps> = ({
  headers,
  rowCount = 6,
  className,
}) => (
  <div
    className={`skeleton-data-table text-no-wrap rounded-0${className ? ` ${className}` : ''}`}
    aria-busy="true"
  >
    <table>
      <thead>
        <tr>
          {headers.map((header, index) => (
            <th key={index}>{header.title}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rowCount }, (_, row) => (
          <tr key={row}>
            {headers.map((_, column) => (
              <td key={column}>
                <div
                  className="skeleton-cell"
                  style={{ inlineSize: `${55 + ((row * 7 + column * 13) % 35)}%` }}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
