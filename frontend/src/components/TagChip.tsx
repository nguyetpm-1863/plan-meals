import React from "react";
import { getTagColor } from "../constants/data";

interface TagChipProps {
  tag: string;
  onRemove?: () => void;
  clickable?: boolean;
  selected?: boolean;
  onClick?: () => void;
}

export const TagChip: React.FC<TagChipProps> = ({
  tag,
  onRemove,
  clickable = false,
  selected = false,
  onClick,
}) => {
  const color = getTagColor(tag);

  return (
    <span
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 12px",
        borderRadius: "16px",
        backgroundColor: selected ? color : `${color}20`,
        color: selected ? "white" : color,
        fontSize: "0.875rem",
        fontWeight: "500",
        margin: "4px",
        border: `1px solid ${color}`,
        cursor: clickable || onClick ? "pointer" : "default",
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => {
        if (clickable || onClick) {
          e.currentTarget.style.backgroundColor = color;
          e.currentTarget.style.color = "white";
        }
      }}
      onMouseLeave={(e) => {
        if (!selected && (clickable || onClick)) {
          e.currentTarget.style.backgroundColor = `${color}20`;
          e.currentTarget.style.color = color;
        }
      }}
    >
      {tag}
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          style={{
            marginLeft: "6px",
            background: "none",
            border: "none",
            color: "inherit",
            cursor: "pointer",
            padding: "0",
            fontSize: "1rem",
            lineHeight: "1",
          }}
        >
          ×
        </button>
      )}
    </span>
  );
};

interface TagSelectorProps {
  availableTags: string[];
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
}

export const TagSelector: React.FC<TagSelectorProps> = ({
  availableTags,
  selectedTags,
  onTagToggle,
}) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <label
        style={{ display: "block", marginBottom: "0.5rem", fontWeight: 500 }}
      >
        Tags (click to select/deselect):
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
        {availableTags.map((tag) => (
          <TagChip
            key={tag}
            tag={tag}
            selected={selectedTags.includes(tag)}
            clickable
            onClick={() => onTagToggle(tag)}
          />
        ))}
      </div>
    </div>
  );
};
