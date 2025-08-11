import * as React from "react";

export default function EmailTemplate({ message }) {
  return (
    <div style={{ fontSize: "16px", fontFamily: "Arial, sans-serif" }}>
      {message}
    </div>
  );
}
